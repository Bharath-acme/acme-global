
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Upload, CheckCircle, FileText, Send, Briefcase } from "lucide-react";

export default function DetailedCareer() {
  const [file, setFile] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (file) setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50 text-gray-900">
      {/* ===== HERO SECTION ===== */}
      <section className="relative h-[70vh] flex flex-col justify-center items-center text-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 bg-[url('/media/career.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 px-6 max-w-3xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-white leading-tight">
            Build Your <span className="text-blue-400">Future</span> With Us
          </h1>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto">
            Join our mission to innovate and secure the digital world.  
            Explore opportunities in <span className="text-blue-400">Cyber Security</span>,{" "}
            <span className="text-blue-400">Cloud Computing</span>, and{" "}
            <span className="text-blue-400">Application Services</span>.
          </p>
        </motion.div>
      </section>

      {/* ===== CAREER DETAILS & FORM ===== */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        {/* Intro Text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Briefcase className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
            Start Your Journey
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We value innovation, collaboration, and passion. Submit your resume and
            take the first step toward joining a team that builds the future of technology.
          </p>
        </motion.div>

        {/* Application Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="relative bg-white/80 backdrop-blur-xl border border-gray-100 p-10 rounded-3xl shadow-2xl space-y-6 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {!submitted ? (
            <>
              <h3 className="text-2xl font-semibold text-gray-800 text-center mb-8">
                Submit Your Application
              </h3>

              {/* Name */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  required
                  className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  required
                  className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition"
                />
              </div>

              {/* Upload Resume */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Upload Resume
                </label>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="border-2 border-dashed border-blue-300 bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition"
                >
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                    id="resume"
                  />
                  <label
                    htmlFor="resume"
                    className="cursor-pointer inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition"
                  >
                    <Upload className="w-5 h-5" /> Choose File
                  </label>
                  {file && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-4 text-gray-700 flex items-center justify-center gap-2"
                    >
                      <FileText className="w-5 h-5 text-blue-500" />
                      {file.name}
                    </motion.p>
                  )}
                </motion.div>
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-400 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-blue-300 transition"
                >
                  Submit Application
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                Application Submitted!
              </h3>
              <p className="text-gray-600">
                Thank you for applying. Our team will review your profile and
                contact you if there’s a match.
              </p>
            </motion.div>
          )}
        </motion.form>
      </section>
    </main>
  );
}
