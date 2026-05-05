import { useState } from 'react';
import { Upload, BarChart3, AlertTriangle, CheckCircle } from 'lucide-react';
import AnomalyDetection from '../components/AnomalyDetection';

export default function CropAnalysis() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">🌾 Crop Analysis</h1>
        <p className="text-gray-600">AI-powered crop disease detection and analysis</p>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Analysis Component */}
        <div className="lg:col-span-2">
          <AnomalyDetection />
        </div>

        {/* Info Panel */}
        <div className="space-y-4">
          {/* Disease Info Card */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <BarChart3 size={20} className="text-blue-600" />
              Common Diseases
            </h3>
            <div className="space-y-3">
              {[
                { name: 'Early Blight', severity: 'High' },
                { name: 'Late Blight', severity: 'Critical' },
                { name: 'Powdery Mildew', severity: 'Medium' },
                { name: 'Rust', severity: 'Medium' },
              ].map((disease) => (
                <div key={disease.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-700">{disease.name}</span>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    disease.severity === 'Critical' ? 'bg-red-100 text-red-800' :
                    disease.severity === 'High' ? 'bg-orange-100 text-orange-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {disease.severity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <CheckCircle size={20} className="text-green-600" />
              Quick Tips
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Upload clear, well-lit crop images for best accuracy</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Include affected and healthy portions in the image</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Act quickly on Critical severity recommendations</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Consult agronomist for treatment plans</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
