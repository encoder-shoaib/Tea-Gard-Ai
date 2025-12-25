import React, { useState } from 'react';
import { Leaf, UploadCloud, Zap, ShieldCheck, AlertCircle, CheckCircle } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Home = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setError(null);
      setResult(null); // Clear previous results
    } else {
      setError('Please select a valid image file (JPG, PNG, etc.)');
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    setLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('image', selectedFile);

    try {
      const response = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Prediction failed. Please try again.');
      }

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      setResult({
        disease: formatDiseaseName(data.disease),
        confidence: data.confidence,
        remedy: data.remedy,
        allProbabilities: data.all_probabilities  // Updated key to match backend response
      });
    } catch (err) {
      setError(err.message || 'Failed to connect to server. Make sure Flask backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const formatDiseaseName = (name) => {
    return name
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const getDiseaseColor = (disease) => {
    if (disease.toLowerCase().includes('healthy')) return 'bg-green-100 border-green-500';
    return 'bg-red-50 border-red-500';
  };

  // Pie chart data preparation
  const pieData = result ? Object.entries(result.allProbabilities).map(([disease, probability]) => ({
    name: formatDiseaseName(disease),
    value: probability * 100, // Convert to percentage for display
  })) : [];

  // Colors for pie slices
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Hero Section */}
      <section className="py-20 px-4 md:px-8 lg:px-16 bg-green-600 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Leaf className="w-16 h-16 animate-pulse" />
            <h1 className="text-4xl md:text-6xl font-bold">
              Tea Leaf Disease Detector
            </h1>
          </div>
          <p className="text-xl md:text-2xl mb-4">
            AI-Powered Solution for Healthy Tea Plantations
          </p>
          <p className="text-lg opacity-90">
            Powered by EfficientNetV2-B0 • 97.88% Accuracy
          </p>
        </div>
      </section>

      {/* Upload Section */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <h2 className="text-3xl font-semibold text-green-800 mb-8 text-center">
          Upload Your Tea Leaf Image
        </h2>

        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg border-2 border-green-200">
          {/* Upload Area */}
          <label
            htmlFor="file-upload"
            className="flex flex-col items-center justify-center cursor-pointer border-2 border-dashed border-green-300 rounded-lg p-8 hover:border-green-500 transition-colors"
          >
            <UploadCloud className="w-16 h-16 text-green-600 mb-4" />
            <input
              id="file-upload"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <p className="text-lg font-medium mb-2 text-gray-700">
              {selectedFile ? selectedFile.name : 'Click to select an image'}
            </p>
            <p className="text-sm text-gray-500">
              Supports: JPG, PNG, JPEG
            </p>
          </label>

          {/* Image Preview */}
          {previewUrl && (
            <div className="mt-6">
              <img
                src={previewUrl}
                alt="Preview"
                className="w-full max-h-96 object-contain rounded-lg shadow-md border-2 border-green-200"
              />
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-4 bg-red-50 border-l-4 border-red-500 rounded flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-red-700">{error}</p>
            </div>
          )}

          {/* Detect Button */}
          <button
            onClick={handleUpload}
            disabled={!selectedFile || loading}
            className={`w-full mt-6 py-3 px-6 rounded-lg font-semibold text-white transition-all ${!selectedFile || loading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-green-600 hover:bg-green-700 hover:shadow-lg'
              }`}
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Analyzing...</span>
              </div>
            ) : (
              'Detect Disease'
            )}
          </button>
        </div>

        {/* Results Section */}
        {result && (
          <div className="mx-auto mt-8 space-y-7 flex justify-center">
            <div className="grid grid-cols-1 lg:grid-cols-[2fr_2fr_2fr] gap-7">
              {/* Main Result Card - Smaller (1fr) */}
              <div className={`p-6 rounded-xl shadow-lg border-l-4 ${getDiseaseColor(result.disease)}`}>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                      Detection Result
                    </h3>
                    <div className="flex items-center gap-2">
                      {result.disease.toLowerCase().includes('healthy') ? (
                        <CheckCircle className="w-6 h-6 text-green-600" />
                      ) : (
                        <AlertCircle className="w-6 h-6 text-red-600" />
                      )}
                      <span className="text-3xl font-bold text-gray-900">
                        {result.disease}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 mb-1">Confidence</p>
                    <p className="text-2xl font-bold text-green-700">
                      {(result.confidence * 100).toFixed(2)}%
                    </p>
                  </div>
                </div>

                {/* Remedy */}
                <div className="mt-4 p-4 bg-white rounded-lg">
                  <p className="font-semibold text-gray-700 mb-2">
                    💊 Recommended Treatment:
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    {result.remedy}
                  </p>
                </div>
              </div>

              {/* Detailed Analysis - Larger (2fr) */}
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                <h4 className="text-xl font-bold text-gray-800 mb-4">
                  Detailed Analysis
                </h4>
                <div className="space-y-3">
                  {Object.entries(result.allProbabilities)
                    .sort((a, b) => b[1] - a[1])
                    .map(([disease, confidence]) => (
                      <div key={disease} className="flex items-center gap-3">
                        <span className="text-sm font-medium text-gray-700 w-32">
                          {formatDiseaseName(disease)}
                        </span>
                        <div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
                          <div
                            className="bg-green-600 h-full rounded-full transition-all duration-500"
                            style={{ width: `${confidence * 100}%` }}
                          />
                        </div>
                        <span className="text-sm font-semibold text-gray-600 w-16 text-right">
                          {(confidence * 100).toFixed(1)}%
                        </span>
                      </div>
                    ))}
                </div>
              </div>

              {/* Pie Chart Below Results */}
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                <h4 className="text-xl font-bold text-gray-800 mb-4 text-center">
                  Probability Distribution Chart
                </h4>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        nameKey="name"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`${value.toFixed(1)}%`]} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>


          </div>
        )}
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 md:px-8 lg:px-16 bg-green-50">
        <h2 className="text-3xl font-semibold text-green-800 mb-12 text-center">
          How It Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white p-8 rounded-xl shadow-lg text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <UploadCloud className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              1. Upload Image
            </h3>
            <p className="text-gray-600">
              Capture or select a clear photo of your tea leaf
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              2. AI Analysis
            </h3>
            <p className="text-gray-600">
              EfficientNetV2-B0 analyzes the image with 97.88% accuracy
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              3. Get Results
            </h3>
            <p className="text-gray-600">
              Receive instant diagnosis and treatment recommendations
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <h2 className="text-3xl font-semibold text-green-800 mb-8 text-center">
          About Our AI Model
        </h2>
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            Our system uses <strong>EfficientNetV2-B0</strong>, a state-of-the-art deep learning model,
            achieving <strong>97.88% accuracy</strong> in detecting tea leaf diseases.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            The model identifies <strong>6 categories</strong>:
          </p>
          <ul className="grid grid-cols-2 gap-3 text-gray-700 mb-4">
            <li className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-green-600" />
              Brown Blight
            </li>
            <li className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-green-600" />
              Caterpillar
            </li>
            <li className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-green-600" />
              Healthy Leaf
            </li>
            <li className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-green-600" />
              Leaf Rust
            </li>
            <li className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-green-600" />
              Mosquito Bug
            </li>
            <li className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-green-600" />
              Red Spider
            </li>
          </ul>
          <p className="text-lg text-gray-700 leading-relaxed">
            Trained on a comprehensive dataset using Google Colab with advanced preprocessing
            and data augmentation techniques to ensure robust real-world performance.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;