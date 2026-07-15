import React from 'react';
import { motion } from 'framer-motion';
import { ABOUT, PERSONAL_INFO } from '../data/personalData';
import { FiBookOpen, FiStar, FiActivity, FiHeart, FiGlobe } from 'react-icons/fi';

export default function About() {
  return (
    <div className="space-y-16 py-6 max-w-5xl mx-auto">

      {/* Header */}
      <div className="text-center md:text-left space-y-3">
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-extrabold tracking-tight"
        >
          About <span className="bg-gradient-to-r from-primary-500 via-violet-500 to-accent-500 bg-clip-text text-transparent">Me</span>
        </motion.h2>
        <div className="h-1 w-20 bg-gradient-to-r from-primary-500 to-accent-500 rounded mx-auto md:mx-0" />
      </div>

      {/* Bio + Strengths Grid */}
      <div className="grid md:grid-cols-12 gap-8 items-start">

        {/* Bio */}
        <div className="md:col-span-7">
          <div className="bg-white/80 dark:bg-dark-900/50 backdrop-blur-md border border-slate-200/50 dark:border-dark-800/40 rounded-xl p-6 h-full space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2.5 text-slate-800 dark:text-white">
              <FiBookOpen className="text-primary-500" /> My Journey
            </h3>
            <p className="text-slate-600 dark:text-dark-300 leading-relaxed text-sm sm:text-base whitespace-pre-line">
              {ABOUT.bio}
            </p>
            <div className="border-t border-slate-200/50 dark:border-dark-800/40 pt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Career Objective</h4>
              <p className="text-slate-500 dark:text-dark-400 text-sm italic">"{ABOUT.careerObjective}"</p>
            </div>
          </div>
        </div>

        {/* Quick Facts */}
        <div className="md:col-span-5 space-y-4">
          {/* Strengths */}
          <div className="bg-white/80 dark:bg-dark-900/50 backdrop-blur-md border border-slate-200/50 dark:border-dark-800/40 rounded-xl p-6 space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-white">
              <FiStar className="text-accent-500" /> Core Strengths
            </h3>
            <ul className="space-y-2.5">
              {ABOUT.strengths.map((s, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-3 text-sm text-slate-700 dark:text-dark-300"
                >
                  <span className="w-2 h-2 rounded-full bg-accent-500 flex-shrink-0" />
                  {s}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Interests */}
          <div className="bg-white/80 dark:bg-dark-900/50 backdrop-blur-md border border-slate-200/50 dark:border-dark-800/40 rounded-xl p-6 space-y-3">
            <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-white">
              <FiHeart className="text-rose-500" /> Interests
            </h3>
            <div className="flex flex-wrap gap-2">
              {ABOUT.interests.map((item, i) => (
                <span key={i} className="text-xs font-semibold px-3 py-1 bg-primary-50 dark:bg-primary-950/20 text-primary-600 dark:text-primary-400 rounded-full border border-primary-200/50 dark:border-primary-800/30">
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="bg-white/80 dark:bg-dark-900/50 backdrop-blur-md border border-slate-200/50 dark:border-dark-800/40 rounded-xl p-6 space-y-3">
            <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-white">
              <FiGlobe className="text-blue-500" /> Languages
            </h3>
            <div className="flex flex-wrap gap-2">
              {ABOUT.languages.map((lang, i) => (
                <span key={i} className="text-xs font-semibold px-3 py-1 bg-slate-100 dark:bg-dark-800 text-slate-600 dark:text-dark-400 rounded-full">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Education Timeline */}
      <div className="space-y-8">
        <h3 className="text-2xl font-bold flex items-center gap-2.5 text-slate-800 dark:text-white">
          <FiActivity className="text-primary-500" /> Education
        </h3>

        <div className="relative pl-6 border-l-2 border-primary-200 dark:border-primary-900 ml-4 space-y-8">
          {ABOUT.education.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative space-y-1.5"
            >
              <div className="absolute -left-[33px] top-1.5 w-4 h-4 rounded-full bg-primary-500 border-4 border-slate-50 dark:border-dark-950 shadow" />
              <span className="inline-block text-[11px] font-bold tracking-wider uppercase text-slate-400 dark:text-dark-500">
                {edu.period}
              </span>
              <h4 className="text-lg font-bold text-slate-800 dark:text-white">{edu.degree}</h4>
              <p className="text-sm font-semibold text-primary-500 dark:text-primary-400">{edu.institution}</p>
              <p className="text-xs font-bold text-accent-600 dark:text-accent-400">{edu.score}</p>
              <p className="text-sm text-slate-500 dark:text-dark-400 leading-relaxed max-w-2xl">{edu.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Hobbies */}
      <div className="bg-white/80 dark:bg-dark-900/50 backdrop-blur-md border border-slate-200/50 dark:border-dark-800/40 rounded-xl p-6 space-y-3">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white">Beyond Academics</h3>
        <div className="flex flex-wrap gap-2">
          {ABOUT.hobbies.map((h, i) => (
            <span key={i} className="text-sm font-semibold px-4 py-1.5 bg-accent-50 dark:bg-accent-950/20 text-accent-700 dark:text-accent-400 rounded-full border border-accent-200/50 dark:border-accent-800/30">
              {h}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
}
