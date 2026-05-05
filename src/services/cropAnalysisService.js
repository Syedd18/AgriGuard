const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

export const SEVERITY_LEVELS = {
  CRITICAL: 'Critical',
  HIGH: 'High',
  MEDIUM: 'Medium',
  LOW: 'Low',
};

class CropAnalysisService {
  constructor() {
    this.analysisCache = new Map();
    this.lastAnalysis = null;
    this.retryAttempts = 3;
    this.retryDelay = 1000;
  }

  async fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result;
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async compressImageFile(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (e) => {
        const img = new Image();
        img.src = e.target.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          if (width > 800 || height > 800) {
            const scale = Math.min(800 / width, 800 / height);
            width = Math.round(width * scale);
            height = Math.round(height * scale);
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          canvas.toBlob((blob) => {
            const compressedFile = new File([blob], file.name, { type: 'image/jpeg' });
            resolve(compressedFile);
          }, 'image/jpeg', 0.8);
        };
      };
    });
  }

  async analyzeImage(imageFile) {
    try {
      const cacheKey = imageFile.name + imageFile.size;
      if (this.analysisCache.has(cacheKey)) {
        return this.analysisCache.get(cacheKey);
      }

      console.log('📦 Compressing image before API call...');
      const compressedFile = await this.compressImageFile(imageFile);

      const base64Image = await this.fileToBase64(compressedFile);
      console.log('✓ Image base64 ready. Size:', Math.round(base64Image.length / 1024), 'KB');

      const analysis = await this.callGeminiAPI(base64Image, this.retryAttempts);

      const result = this.parseAnalysisResponse(analysis);

      this.analysisCache.set(cacheKey, result);
      this.lastAnalysis = result;

      return result;
    } catch (error) {
      console.error('Image analysis error:', error);
      return this.getFallbackAnalysis();
    }
  }

  async callGeminiAPI(base64Image, attemptsLeft) {
    try {
      const payload = {
        contents: [
          {
            parts: [
              {
                inlineData: {
                  mimeType: 'image/jpeg',
                  data: base64Image,
                },
              },
              {
                text: `You are an expert agricultural scientist. Analyze this farm/crop image and provide:
1. Disease Detection: Identify any visible crop diseases or issues (e.g., blight, rust, mildew, yellowing, wilting)
2. Crop Health Status: Overall assessment (Healthy, At-Risk, Diseased)
3. Severity Level: Rate the severity (Critical, High, Medium, Low)
4. Affected Area: Percentage of crop affected
5. Recommendations: Actionable recommendations for farmer
6. Confidence Score: Your confidence in the analysis (0-100%)

Respond ONLY with a valid JSON object, no markdown, no code fences, no explanation. Use exactly these keys:
{
  "disease": "string",
  "healthStatus": "Healthy|At-Risk|Diseased",
  "severity": "Critical|High|Medium|Low",
  "affectedArea": number between 0 and 100,
  "recommendations": "string with actionable steps",
  "confidence": number between 0 and 100,
  "details": "string with detailed analysis"
}`,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.3,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
          thinkingConfig: { thinkingBudget: 0 },
        },
      };

      const controller = new AbortController();
      const timeoutId = setTimeout(() => {
        console.warn('⏱️ Aborting API call after 30 seconds');
        controller.abort();
      }, 30000);

      console.log('🔍 Calling Gemini API...');
      console.log('📡 API URL:', GEMINI_API_URL);
      console.log('🔑 API Key:', GEMINI_API_KEY?.substring(0, 15) + '...');
      console.log('📦 Payload size:', Math.round(JSON.stringify(payload).length / 1024), 'KB');

      const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      console.log('📡 API Response status:', response.status);

      if (!response.ok) {
        const errorData = await response.text();
        console.error('API Error Response:', errorData);

        if (response.status === 429 && attemptsLeft > 0) {
          console.log('⏳ Rate limited. Retrying after delay...');
          await new Promise(resolve => setTimeout(resolve, this.retryDelay));
          return this.callGeminiAPI(base64Image, attemptsLeft - 1);
        }
        throw new Error(`API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();

      const parts = data.candidates?.[0]?.content?.parts;
      const content = parts?.find(p => p.text)?.text;

      if (!content) {
        console.error('No content in API response:', JSON.stringify(data, null, 2));
        throw new Error('No content in API response');
      }

      console.log('✅ API returned content successfully');
      return content;
    } catch (error) {
      console.error('❌ Gemini API call error:', error.message);
      if (error.name === 'AbortError') {
        console.error('⏱️ API call timed out - using fallback analysis');
        return null;
      }
      if (attemptsLeft > 0 && !error.message.includes('404') && !error.message.includes('403')) {
        console.log(`🔄 Retrying... (${attemptsLeft} attempts left)`);
        await new Promise(resolve => setTimeout(resolve, this.retryDelay));
        return this.callGeminiAPI(base64Image, attemptsLeft - 1);
      }
      throw error;
    }
  }

  parseAnalysisResponse(response) {
    try {
      if (!response) return this.getFallbackAnalysis();

      console.log('Raw API response:', response);

      // Strip markdown code fences if present
      let cleaned = response
        .replace(/```json\s*/gi, '')
        .replace(/```\s*/g, '')
        .trim();

      // Extract JSON object
      const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        console.error('No JSON found in response:', response);
        return this.getFallbackAnalysis();
      }

      const parsed = JSON.parse(jsonMatch[0]);

      return {
        disease: parsed.disease || 'Unknown',
        healthStatus: parsed.healthStatus || 'Unknown',
        severity: this.normalizeSeverity(parsed.severity),
        affectedArea: Math.min(100, Math.max(0, Number(parsed.affectedArea) || 0)),
        recommendations: parsed.recommendations || 'No specific recommendations available',
        confidence: Math.min(100, Math.max(0, Number(parsed.confidence) || 0)),
        details: parsed.details || '',
        timestamp: new Date().toISOString(),
        source: 'Gemini 2.5 Flash',
      };
    } catch (error) {
      console.error('Parse error:', error);
      return this.getFallbackAnalysis();
    }
  }

  normalizeSeverity(severity) {
    if (!severity) return SEVERITY_LEVELS.MEDIUM;
    const normalized = {
      'critical': SEVERITY_LEVELS.CRITICAL,
      'high': SEVERITY_LEVELS.HIGH,
      'medium': SEVERITY_LEVELS.MEDIUM,
      'low': SEVERITY_LEVELS.LOW,
    };
    return normalized[severity.toLowerCase()] || SEVERITY_LEVELS.MEDIUM;
  }

  getFallbackAnalysis() {
    return {
      disease: 'Analysis Unavailable',
      healthStatus: 'Unable to Assess',
      severity: SEVERITY_LEVELS.LOW,
      affectedArea: 0,
      recommendations: 'The AI analysis service is temporarily unavailable. Please try again in a few moments. Tips: Use clear, well-lit images with good focus on the crop.',
      confidence: 0,
      details: 'Analysis service temporarily unavailable. Please ensure you have a stable internet connection and try again.',
      timestamp: new Date().toISOString(),
      source: 'Fallback - Service Unavailable',
      isFromFallback: true,
    };
  }

  getSeverityColor(severity) {
    const colors = {
      [SEVERITY_LEVELS.CRITICAL]: 'text-red-600 bg-red-50',
      [SEVERITY_LEVELS.HIGH]: 'text-orange-600 bg-orange-50',
      [SEVERITY_LEVELS.MEDIUM]: 'text-yellow-600 bg-yellow-50',
      [SEVERITY_LEVELS.LOW]: 'text-green-600 bg-green-50',
    };
    return colors[severity] || 'text-gray-600 bg-gray-50';
  }

  getSeverityBadgeClass(severity) {
    const badgeClasses = {
      [SEVERITY_LEVELS.CRITICAL]: 'bg-red-100 text-red-800',
      [SEVERITY_LEVELS.HIGH]: 'bg-orange-100 text-orange-800',
      [SEVERITY_LEVELS.MEDIUM]: 'bg-yellow-100 text-yellow-800',
      [SEVERITY_LEVELS.LOW]: 'bg-green-100 text-green-800',
    };
    return badgeClasses[severity] || 'bg-gray-100 text-gray-800';
  }

  getLastAnalysis() {
    return this.lastAnalysis;
  }

  clearCache() {
    this.analysisCache.clear();
  }

  getCacheSize() {
    return this.analysisCache.size;
  }

  async analyzeMultiple(imageFiles) {
    const results = [];
    for (const file of imageFiles) {
      try {
        const result = await this.analyzeImage(file);
        results.push({ file: file.name, ...result });
      } catch (error) {
        results.push({ file: file.name, error: error.message });
      }
    }
    return results;
  }

  getStatistics() {
    if (!this.lastAnalysis) return null;
    return {
      disease: this.lastAnalysis.disease,
      severity: this.lastAnalysis.severity,
      affectedArea: this.lastAnalysis.affectedArea,
      confidence: this.lastAnalysis.confidence,
      timestamp: this.lastAnalysis.timestamp,
    };
  }
}

export const cropAnalysisService = new CropAnalysisService();