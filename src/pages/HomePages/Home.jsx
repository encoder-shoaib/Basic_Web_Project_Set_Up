import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, UploadCloud, Zap, ShieldCheck } from 'lucide-react';
import { FaLeaf } from 'react-icons/fa';
import { Player } from '@lottiefiles/react-lottie-player'; // Assuming you have a Lottie animation file

const Home = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    setLoading(true);
    setTimeout(() => {
      setResult({
        disease: 'Leaf Rust',
        confidence: 0.95,
        remedy: 'Apply fungicide and improve air circulation.',
      });
      setLoading(false);
    }, 2000);
  };

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const staggerChildren = {
    visible: { transition: { staggerChildren: 0.2 } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Hero Section */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={staggerChildren}
        className="py-20 px-4 md:px-8 lg:px-16 bg-green-600 text-white text-center"
      >
        <motion.h1
          variants={fadeIn}
          className="text-4xl md:text-6xl font-bold mb-4 flex items-center justify-center gap-2"
        >
          <FaLeaf className="text-5xl" /> Tea Leaf Disease Detector
        </motion.h1>
        <motion.p variants={fadeIn} className="text-xl md:text-2xl mb-8">
          AI-Powered Solution for Healthy Tea Plantations
        </motion.p>
        <motion.div variants={fadeIn} className="max-w-md mx-auto">
          <Player
            autoplay
            loop
            src="https://assets.lottiefiles.com/packages/lf20_2b9ycc.json" // Replace with your tea/leaf animation URL or local file
            style={{ height: '200px', width: '200px' }}
          />
        </motion.div>
      </motion.section>

      {/* Upload Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerChildren}
        className="py-16 px-4 md:px-8 lg:px-16"
      >
        <motion.h2 variants={fadeIn} className="text-3xl font-semibold text-green-800 mb-8 text-center">
          Upload Your Tea Leaf Image
        </motion.h2>
        <motion.div
          variants={fadeIn}
          className="max-w-lg mx-auto bg-white p-8 rounded-xl shadow-lg border border-green-200"
        >
          <label htmlFor="file-upload" className="flex flex-col items-center cursor-pointer">
            <UploadCloud className="w-12 h-12 text-green-600 mb-4" />
            <input
              id="file-upload"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <p className="text-lg font-medium mb-2">
              {selectedFile ? selectedFile.name : 'Select an image'}
            </p>
          </label>
          <button
            onClick={handleUpload}
            disabled={!selectedFile || loading}
            className="btn btn-primary w-full mt-4 bg-green-600 hover:bg-green-700 text-white"
          >
            {loading ? (
              <span className="loading loading-spinner"></span>
            ) : (
              'Detect Disease'
            )}
          </button>
        </motion.div>

        {result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-lg mx-auto mt-8 bg-green-50 p-6 rounded-xl shadow-md"
          >
            <h3 className="text-2xl font-bold text-green-800 mb-4">Detection Result</h3>
            <p><strong>Disease:</strong> {result.disease}</p>
            <p><strong>Confidence:</strong> {(result.confidence * 100).toFixed(2)}%</p>
            <p><strong>Recommended Remedy:</strong> {result.remedy}</p>
          </motion.div>
        )}
      </motion.section>

      {/* How It Works Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerChildren}
        className="py-16 px-4 md:px-8 lg:px-16 bg-green-50"
      >
        <motion.h2 variants={fadeIn} className="text-3xl font-semibold text-green-800 mb-12 text-center">
          How It Works
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div variants={fadeIn} className="card bg-white shadow-xl">
            <div className="card-body items-center text-center">
              <Zap className="w-10 h-10 text-green-600 mb-4" />
              <h3 className="card-title">Upload Image</h3>
              <p>Capture or select a photo of your tea leaf.</p>
            </div>
          </motion.div>
          <motion.div variants={fadeIn} className="card bg-white shadow-xl">
            <div className="card-body items-center text-center">
              <Leaf className="w-10 h-10 text-green-600 mb-4" />
              <h3 className="card-title">AI Analysis</h3>
              <p>Our ML model detects diseases with 97% accuracy using EfficientNetV2-B0.</p>
            </div>
          </motion.div>
          <motion.div variants={fadeIn} className="card bg-white shadow-xl">
            <div className="card-body items-center text-center">
              <ShieldCheck className="w-10 h-10 text-green-600 mb-4" />
              <h3 className="card-title">Get Results</h3>
              <p>Receive instant diagnosis and remedies.</p>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerChildren}
        className="py-16 px-4 md:px-8 lg:px-16"
      >
        <motion.h2 variants={fadeIn} className="text-3xl font-semibold text-green-800 mb-8 text-center">
          About Our AI Model
        </motion.h2>
        <motion.p variants={fadeIn} className="max-w-3xl mx-auto text-lg text-gray-700">
          Powered by advanced Machine Learning and Deep Learning technologies, our system identifies common tea leaf diseases like Brown Blight, Caterpillar, Leaf Rust, Red Spider, and Tea Mosquito Bug with high precision. Trained on a diverse dataset, it helps farmers act quickly to protect their crops.
        </motion.p>
      </motion.section>
    </div>
  );
};

export default Home;