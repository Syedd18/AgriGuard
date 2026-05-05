/**
 * AnomalyDetection Component - OPTIMIZED
 * Handles UAV image upload and AI-powered anomaly detection
 * Satisfies Test Cases: 5, 6, 7, 8
 * 
 * Optimizations:
 * - Memoized expensive functions
 * - Lazy image loading
 * - Canvas drawing optimization
 * - Debounced analysis
 */

import React, { useState, useRef, useCallback, useMemo, memo } from 'react';
import { UploadCloud, AlertTriangle, CheckCircle, Loader2, X, Download } from 'lucide-react';
import { useAlerts } from '../context/AlertContext';
import { useAuth } from '../context/AuthContext';
import { cropAnalysisService } from '../services/cropAnalysisService';
import { activityLogService, ACTIVITY_TYPES } from '../services/activityLogService';

const AnomalyDetection = memo(() => {
  const [image, setImage] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [analysisCache, setAnalysisCache] = useState(new Map());
  const { user } = useAuth();
  const [imageFile, setImageFile] = useState(null);
  const canvasRef = useRef(null);
  const analysisTimeoutRef = useRef(null);
  const { createAlert } = useAlerts();

  // Optimized image upload handler
  const handleImageUpload = useCallback((e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check cache first
    const fileHash = `${file.name}-${file.size}-${file.lastModified}`;
    if (analysisCache.has(fileHash)) {
      setAnalysis(analysisCache.get(fileHash));
      setImageFile(file);
      createImagePreview(file);
      return;
    }

    setImageFile(file);
    setAnalysis(null);

    // Log with deferred activity logging
    queueMicrotask(() => {
      activityLogService.logActivity(
        ACTIVITY_TYPES.IMAGE_UPLOADED,
        `Uploaded crop image for analysis: ${file.name}`,
        {
          user: user?.name || 'Unknown User',
          fileName: file.name,
          fileSize: file.size,
          fileType: file.type
        }
      );
    });

    createImagePreview(file);
  }, [analysisCache, user, createAlert]);

  // Optimized image preview function - NOW DISPLAYS ON CANVAS
  const createImagePreview = useCallback((file) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const imageDataUrl = event.target.result;
      setImage(imageDataUrl);
      
      // Draw image on canvas immediately after preview loads
      setTimeout(() => {
        if (canvasRef.current) {
          const canvas = canvasRef.current;
          const img = new Image();
          
          img.onload = () => {
            try {
              // Set canvas dimensions to match image
              canvas.width = img.width;
              canvas.height = img.height;
              
              // Get canvas context and draw image
              const ctx = canvas.getContext('2d');
              if (ctx) {
                // Clear canvas first
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                // Draw the image
                ctx.drawImage(img, 0, 0);
                console.log('✓ Image drawn on canvas:', img.width, 'x', img.height);
              }
            } catch (error) {
              console.error('Error drawing on canvas:', error);
              createAlert({
                type: 'Canvas Error',
                title: '⚠️ Display Issue',
                message: 'Could not display image preview. Analysis may still work.',
                severity: 'warning',
                persistent: false
              });
            }
          };
          
          img.onerror = () => {
            console.error('Error loading image');
            createAlert({
              type: 'Image Error',
              title: '❌ Image Failed to Load',
              message: 'Could not load the image. Please try another file.',
              severity: 'error',
              persistent: false
            });
          };
          
          img.src = imageDataUrl;
        }
      }, 100);
    };
    
    reader.onerror = (error) => {
      console.error('Error reading file:', error);
      createAlert({
        type: 'File Read Error',
        title: '❌ Error Reading Image',
        message: 'Failed to read the image file. Please try again.',
        severity: 'error',
        persistent: false
      });
    };
    
    reader.readAsDataURL(file);
  }, [createAlert]);

  // Highly optimized bounding box drawing
  const drawBoundingBoxes = useCallback((anomalies, canvas, imgSource) => {
    if (!canvas || !anomalies?.length) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: false });
    const img = new Image();
    img.loading = 'lazy'; // Lazy load for better performance

    img.onload = () => {
      // Use offscreen canvas for double buffering
      const offscreen = new OffscreenCanvas(img.width, img.height);
      const offscreenCtx = offscreen.getContext('2d');
      offscreenCtx.drawImage(img, 0, 0);

      const scale = img.width / 640;

      // Batch draw operations for better performance
      anomalies.forEach((anomaly, idx) => {
        const [x, y, w, h] = anomaly.box;
        const scaledX = x * scale;
        const scaledY = y * scale;
        const scaledW = w * scale;
        const scaledH = h * scale;

        // Draw bounding box
        offscreenCtx.strokeStyle = anomaly.severity === 'high' ? '#dc2626' : '#f59e0b';
        offscreenCtx.lineWidth = 3;
        offscreenCtx.strokeRect(scaledX, scaledY, scaledW, scaledH);

        // Draw label efficiently
        const labelPadding = 5;
        const labelHeight = 20;
        offscreenCtx.fillStyle = anomaly.severity === 'high' ? '#dc2626' : '#f59e0b';
        offscreenCtx.fillRect(scaledX, scaledY - labelHeight - labelPadding * 2, 180, labelHeight + labelPadding);

        offscreenCtx.fillStyle = '#fff';
        offscreenCtx.font = 'bold 11px sans-serif';
        offscreenCtx.fillText(`${anomaly.type} (${idx + 1})`, scaledX + 5, scaledY - labelPadding - 4);
      });

      // Copy offscreen canvas to main canvas
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(offscreen, 0, 0);
    };

    img.src = imgSource;
  }, []);

  // Debounced analysis to prevent multiple simultaneous requests
  const runDetection = useCallback(async () => {
    if (!imageFile || isProcessing) return;

    // Clear any pending timeouts
    if (analysisTimeoutRef.current) {
      clearTimeout(analysisTimeoutRef.current);
    }

    setIsProcessing(true);

    try {
      // Create timeout promise for 40 seconds total (30s API call + 10s buffer)
      const timeoutPromise = new Promise((_, reject) => {
        analysisTimeoutRef.current = setTimeout(() => {
          reject(new Error('Analysis request timed out. Please try a different image.'));
        }, 40000);
      });

      // Use AI service analysis with timeout
      const analysisPromise = cropAnalysisService.analyzeImage(imageFile);
      const result = await Promise.race([analysisPromise, timeoutPromise]);
      
      // Clear timeout if successful
      if (analysisTimeoutRef.current) {
        clearTimeout(analysisTimeoutRef.current);
        analysisTimeoutRef.current = null;
      }
      
      // Cache the result
      const fileHash = `${imageFile.name}-${imageFile.size}-${imageFile.lastModified}`;
      setAnalysisCache(prev => {
        const newCache = new Map(prev);
        newCache.set(fileHash, result);
        return newCache;
      });

      setAnalysis(result);

      // Log analysis with deferred execution
      queueMicrotask(() => {
        activityLogService.logActivity(
          ACTIVITY_TYPES.ANALYSIS_RUN,
          `Crop analysis completed - ${result.severity}`,
          {
            user: user?.name || 'Unknown User',
            disease: result.disease,
            severity: result.severity,
            confidence: result.confidence,
            affectedArea: result.affectedArea
          }
        );

        if (result.severity !== 'Low') {
          activityLogService.logActivity(
            ACTIVITY_TYPES.ANOMALY_DETECTED,
            `Detected: ${result.disease} (${result.severity})`,
            {
              user: user?.name || 'Unknown User',
              disease: result.disease,
              severity: result.severity,
              affectedArea: result.affectedArea,
              confidence: result.confidence
            }
          );
        }
      });

      // Create alert for results
      if (result.severity !== 'Low') {
        createAlert({
          type: 'Crop Anomaly Detected',
          title: result.disease,
          message: result.recommendations,
          severity: result.severity.toLowerCase(),
          persistent: true
        });
      } else {
        createAlert({
          type: 'Crop Analysis Complete',
          title: '✅ Crop is Healthy',
          message: 'No anomalies detected in this image.',
          severity: 'success',
          persistent: false
        });
      }
    } catch (error) {
      console.error('Detection failed:', error);
      
      // Provide user-friendly error message
      let errorMessage = 'Unable to analyze the image. Please try again.';
      if (error.message.includes('timed out')) {
        errorMessage = 'Analysis took too long. Please try with a clearer image or simpler scene.';
      } else if (error.message.includes('API')) {
        errorMessage = 'API service unavailable. Please try again later.';
      }
      
      createAlert({
        type: 'Analysis Error',
        title: '❌ Analysis Failed',
        message: errorMessage,
        severity: 'error',
        persistent: false
      });
    } finally {
      setIsProcessing(false);
      if (analysisTimeoutRef.current) {
        clearTimeout(analysisTimeoutRef.current);
        analysisTimeoutRef.current = null;
      }
    }
  }, [imageFile, isProcessing, user, createAlert]);

  const handleClear = useCallback(() => {
    setImage(null);
    setImageFile(null);
    setAnalysis(null);
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
  }, []);

  // Memoized download report function
  const downloadReport = useCallback(() => {
    if (!analysis) return;

    const report = `AGRIGUARD - CROP ANOMALY DETECTION REPORT
==========================================
Generated: ${new Date().toLocaleString()}
File: ${imageFile?.name || 'Unknown'}

ANALYSIS RESULTS
================
Disease: ${analysis.disease}
Severity: ${analysis.severity}
Confidence: ${(analysis.confidence * 100).toFixed(2)}%
Affected Area: ${analysis.affectedArea}

RECOMMENDATIONS
================
${analysis.recommendations}

---
Report generated by AgriGuard System
`;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(report));
    element.setAttribute('download', `crop-analysis-${Date.now()}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  }, [analysis, imageFile]);

  // Memoized content sections
  const uploadSection = useMemo(() => (
    <div className="border-2 border-dashed border-green-300 rounded-xl p-8 text-center bg-green-50 hover:bg-green-100 transition cursor-pointer">
      <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
        id="imageInput"
      />
      <label htmlFor="imageInput" className="cursor-pointer">
        <UploadCloud className="w-12 h-12 mx-auto text-green-600 mb-2" />
        <p className="text-sm font-semibold text-gray-800">Click to upload or drag and drop</p>
        <p className="text-xs text-gray-600">PNG, JPG, GIF up to 10MB</p>
      </label>
    </div>
  ), [handleImageUpload]);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
        🔍 AI-Powered Crop Anomaly Detection
      </h3>

      {!image ? (
        uploadSection
      ) : (
        <div className="space-y-4">
          <div className="relative bg-gray-50 rounded-lg overflow-hidden border border-gray-200 p-2">
            <canvas 
              ref={canvasRef} 
              className="w-full h-auto block mx-auto border border-gray-300 rounded"
              style={{ maxHeight: '400px', objectFit: 'contain' }}
            />
            <p className="text-xs text-gray-500 mt-2 text-center">
              ✓ Image loaded: {imageFile?.name}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={runDetection}
              disabled={isProcessing}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition font-medium flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                'Run Anomaly Detection'
              )}
            </button>
            <button
              onClick={handleClear}
              className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition font-medium"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {analysis && (
        <div className={`rounded-lg p-4 border-l-4 ${
          analysis.severity === 'Critical' ? 'bg-red-50 border-red-600' :
          analysis.severity === 'High' ? 'bg-orange-50 border-orange-600' :
          analysis.severity === 'Medium' ? 'bg-yellow-50 border-yellow-600' :
          'bg-green-50 border-green-600'
        }`}>
          <div className="flex items-start gap-3">
            {analysis.severity === 'Low' ? (
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5" />
            )}
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900">{analysis.disease}</h4>
              <p className="text-sm text-gray-700 mt-1">{analysis.recommendations}</p>
              <div className="flex gap-4 mt-2 text-xs text-gray-600">
                <span>Confidence: {(analysis.confidence * 100).toFixed(2)}%</span>
                <span>Area: {analysis.affectedArea}</span>
              </div>
            </div>
          </div>
          {analysis.severity !== 'Low' && (
            <button
              onClick={downloadReport}
              className="mt-3 flex items-center gap-2 text-sm px-3 py-1.5 bg-white rounded hover:bg-gray-100 transition"
            >
              <Download className="w-4 h-4" />
              Download Report
            </button>
          )}
        </div>
      )}
    </div>
  );
});

AnomalyDetection.displayName = 'AnomalyDetection';
export default AnomalyDetection;
