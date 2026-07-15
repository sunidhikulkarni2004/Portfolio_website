import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/personalData';
import { FiDownload, FiEye, FiFileText, FiBriefcase, FiBookOpen, FiAward } from 'react-icons/fi';

export default function Resume() {
  return (
    <div className="space-y-12 py-6 max-w-5xl mx-auto">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 border-b border-slate-200/50 dark:border-dark-800/40 pb-6">
        <div className="space-y-2">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight"
          >
            My <span className="bg-gradient-to-r from-primary-500 via-violet-500 to-accent-500 bg-clip-text text-transparent">Resume</span>
          </motion.h2>
          <p className="text-sm text-slate-500 dark:text-dark-400">
            View or download a copy of my professional qualifications and career summary.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <a href={PERSONAL_INFO.resumeUrl} target="_blank" rel="noopener noreferrer">
            <button className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-primary-500 text-primary-500 font-semibold rounded-xl hover:bg-primary-500/10 transition-all text-sm">
              <FiEye /> View PDF
            </button>
          </a>
          <a href={PERSONAL_INFO.resumeUrl} download="Sunidhi_R_Kulkarni_Resume.pdf">
            <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl shadow-md shadow-primary-500/20 transition-all text-sm">
              <FiDownload /> Download Resume
            </button>
          </a>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid lg:grid-cols-2 gap-8 items-start">

        {/* Left: Interactive Visual CV */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2.5">
            <FiFileText className="text-primary-500" /> Curriculum Vitae
          </h3>

          {/* Experience */}
          <div className="bg-white/80 dark:bg-dark-900/50 backdrop-blur-md border border-slate-200/50 dark:border-dark-800/40 rounded-xl p-6 space-y-5">
            <h4 className="font-bold text-slate-700 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-dark-800 pb-2">
              <FiBriefcase className="text-primary-500 text-sm" /> Internship Experience
            </h4>
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-primary-500 uppercase">Apr 2024 – May 2024</span>
              <h5 className="font-bold text-slate-800 dark:text-slate-100 text-sm sm:text-base">Python Developer Intern</h5>
              <p className="text-xs text-slate-400">EZ Training and Technologies</p>
              <p className="text-xs text-slate-500 dark:text-dark-400 pt-1 leading-relaxed">
                Built a log file analyzer tool using Python to parse, visualize, and detect anomalies in system log data. Gained real-world experience in data analytics workflows and visualization libraries.
              </p>
            </div>
          </div>

          {/* Education */}
          <div className="bg-white/80 dark:bg-dark-900/50 backdrop-blur-md border border-slate-200/50 dark:border-dark-800/40 rounded-xl p-6 space-y-5">
            <h4 className="font-bold text-slate-700 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-dark-800 pb-2">
              <FiBookOpen className="text-accent-500 text-sm" /> Education
            </h4>
            <div className="space-y-4">
              {[
                { period: '2022 – 2026', degree: 'B.E. in AI & Machine Learning', school: 'Ballari Institute of Technology & Management', score: 'CGPA: 7.85' },
                { period: '2020 – 2022', degree: 'Pre-University (PCMB)', school: 'Sri Vidyaniketan PU College', score: '68%' },
                { period: '2008 – 2020', degree: 'SSLC', school: 'Bethel English Medium High School', score: '81.6%' },
              ].map((edu, i) => (
                <div key={i}>
                  <span className="text-[10px] font-bold text-accent-500 uppercase">{edu.period}</span>
                  <h5 className="font-bold text-slate-800 dark:text-slate-100 text-sm">{edu.degree}</h5>
                  <p className="text-xs text-slate-400">{edu.school}</p>
                  <p className="text-xs text-primary-500 font-semibold mt-0.5">{edu.score}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Publication */}
          <div className="bg-white/80 dark:bg-dark-900/50 backdrop-blur-md border border-slate-200/50 dark:border-dark-800/40 rounded-xl p-6 space-y-3">
            <h4 className="font-bold text-slate-700 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-dark-800 pb-2">
              <FiAward className="text-amber-500 text-sm" /> Research Publication
            </h4>
            <p className="text-sm text-slate-600 dark:text-dark-300 leading-relaxed">
              <span className="font-bold text-slate-800 dark:text-white">"Agentic AI-based Email Classification"</span><br />
              IJSREM Journal · March 2026
            </p>
          </div>
        </div>

        {/* Right: PDF Viewer */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2.5">
            <FiAward className="text-primary-500" /> Document Preview
          </h3>
          <div className="w-full h-[620px] rounded-2xl overflow-hidden shadow-xl border border-slate-200 dark:border-dark-800 bg-slate-100 dark:bg-dark-900 flex items-center justify-center">
            <iframe
              src={PERSONAL_INFO.resumeUrl}
              title="Resume Preview"
              className="w-full h-full"
            />
          </div>
          <p className="text-xs text-center text-slate-400 dark:text-dark-500">
            If the preview doesn't load, use the Download button above.
          </p>
        </div>

      </div>
    </div>
  );
}
