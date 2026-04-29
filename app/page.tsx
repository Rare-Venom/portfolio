"use client";

import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Portfolio() {
  
  return (
    <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-6 md:px-20 py-6 fixed w-full z-50 backdrop-blur-xl bg-black/70 border-b border-gray-800">
        
        {/* NAME + PHOTO */}
        <div className="flex items-center gap-3">
          <img src="/profile.jpg" className="w-8 h-8 rounded-full object-cover" />
          <h1 className="text-lg font-semibold tracking-wide">NACHIKET HARISH JAT</h1>
        </div>

        {/* CONTACT + RESUME */}
        <div className="flex items-center gap-4">
          <a href="mailto:nachiketjat4@gmail.com" className="text-sm text-gray-400 hover:text-white transition">
            Contact
          </a>
          <a href="/resume.pdf" download className="px-4 py-2 border border-gray-700 rounded-full hover:bg-white hover:text-black transition text-sm">
            Resume
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.h1 variants={fadeUp} initial="hidden" animate="visible" className="text-5xl md:text-7xl font-bold mb-6">
          Building AI-Powered
          <br />
          <span className="bg-gradient-to-r from-white via-gray-400 to-gray-600 bg-clip-text text-transparent">
            Scalable Systems
          </span>
        </motion.h1>

        <motion.p variants={fadeUp} initial="hidden" animate="visible" className="text-gray-400 max-w-xl text-lg mb-10">
          AI Developer focused on building intelligent applications and scalable backend systems solving real world problems.
        </motion.p>

        <motion.button
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
          className="px-6 py-3 bg-white text-black rounded-full hover:scale-105 transition"
        >
          View Work
        </motion.button>
      </section>

      {/* PROFILE */}
      <section className="px-6 md:px-20 py-20 flex flex-col items-center text-center">
        <img src="/profile.jpg" className="w-40 h-40 rounded-full object-cover border border-gray-700 mb-6" />
        <p className="text-gray-400 max-w-xl">
          Final-year Computer Science student specializing in AI, backend systems, and real-world applications.
        </p>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-6 md:px-20 py-32">
        <h2 className="text-4xl font-semibold mb-16 text-center">Featured Projects</h2>

        <div className="space-y-32 max-w-5xl mx-auto">

          {/* PROJECT 1 */}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <img src="/projects/medassist.png" className="rounded-2xl shadow-xl" />
            <div>
              <h3 className="text-3xl font-bold mb-6">Med-Assist AI</h3>
              <ul className="text-gray-400 space-y-2 text-sm">
                <li>• AI chatbot for symptom analysis</li>
                <li>• Integrated Gemini API</li>
                <li>• FastAPI backend system</li>
                <li>• Scalable architecture</li>
              </ul>
            </div>
          </div>

          {/* PROJECT 2 */}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="order-2 md:order-1">
              <h3 className="text-3xl font-bold mb-6">Plant Identification</h3>
              <ul className="text-gray-400 space-y-2 text-sm">
                <li>• MobileNet-based classification</li>
                <li>• Real-time predictions</li>
                <li>• Integrated plant data system</li>
                <li>• User-friendly interface</li>
              </ul>
            </div>
            <img src="/projects/plant.png" className="rounded-2xl shadow-xl order-1 md:order-2" />
          </div>

        </div>
      </section>

      {/* OTHER PROJECTS */}
      <section className="px-6 md:px-20 pb-32">
        <h2 className="text-3xl mb-10 text-center">Other Projects</h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">

          <div className="p-6 border border-gray-800 rounded-xl hover:bg-gray-900 transition">
            <h3 className="font-semibold mb-2">Hate Speech Detection</h3>
            <p className="text-gray-400 text-sm">NLP model to classify harmful text.</p>
            
          </div>

          <div className="p-6 border border-gray-800 rounded-xl hover:bg-gray-900 transition">
            <h3 className="font-semibold mb-2">Spam Detection</h3>
            <p className="text-gray-400 text-sm">Machine Learning model to detect spam messages.</p>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section className="text-center py-24">
        <h2 className="text-3xl mb-6">Let’s Connect</h2>
        <a href="mailto:nachiketjat4@gmail.com" className="px-8 py-3 bg-white text-black rounded-full hover:scale-105 transition">
          Email Me
        </a>
      </section>

      <footer className="text-center text-gray-600 py-10 border-t border-gray-800">
        © 2026 Nachiket Harish Jat
      </footer>
    </div>
  );
}