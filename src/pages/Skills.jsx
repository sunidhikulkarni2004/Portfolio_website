import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../data/personalData';
import {
  DiJavascript1, DiPython, DiGit, DiDatabase,
} from 'react-icons/di';
import {
  FaReact, FaHtml5, FaCss3Alt, FaJava, FaGithub,
} from 'react-icons/fa';
import { SiTailwindcss, SiJupyter, SiStreamlit } from 'react-icons/si';
import { FiCpu, FiTerminal, FiCode } from 'react-icons/fi';

// Map skill name → icon
const getIcon = (name) => {
  const n = name.toLowerCase();
  if (n.includes('python')) return DiPython;
  if (n.includes('java') && !n.includes('javascript')) return FaJava;
  if (n.includes('javascript')) return DiJavascript1;
  if (n.includes('react')) return FaReact;
  if (n.includes('html')) return FaHtml5;
  if (n.includes('css')) return FaCss3Alt;
  if (n.includes('tailwind')) return SiTailwindcss;
  if (n.includes('github')) return FaGithub;
  if (n.includes('git')) return DiGit;
  if (n.includes('jupyter')) return SiJupyter;
  if (n.includes('machine') || n.includes('nlp') || n.includes('classification')) return FiCpu;
  if (n.includes('data') || n.includes('visual')) return FiCode;
  if (n.includes('vs code') || n.includes('terminal')) return FiTerminal;
  return DiDatabase;
};

const LEVEL_COLOR = {
  Beginner: 'text-amber-500 bg-amber-50 dark:bg-amber-950/20',
  Intermediate: 'text-blue-500 bg-blue-50 dark:bg-blue-950/20',
  Advanced: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20',
  Expert: 'text-violet-600 bg-violet-50 dark:bg-violet-950/20',
};

export default function Skills() {
  const categories = ['All', 'Programming Languages', 'Frontend', 'AI / ML', 'Tools'];
  const [selected, setSelected] = useState('All');

  const filtered = selected === 'All' ? SKILLS : SKILLS.filter(s => s.category === selected);

  return (
    <div className="space-y-12 py-6">

      {/* Header */}
      <div className="text-center space-y-3">
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-extrabold tracking-tight"
        >
          My <span className="bg-gradient-to-r from-primary-500 via-violet-500 to-accent-500 bg-clip-text text-transparent">Skills</span>
        </motion.h2>
        <p className="text-slate-500 dark:text-dark-400 max-w-lg mx-auto text-sm sm:text-base">
          Technologies I've worked with — from frontend development to AI/ML pipelines.
        </p>
        <div className="h-1 w-20 bg-gradient-to-r from-primary-500 to-accent-500 rounded mx-auto" />
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap justify-center gap-2.5">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-300 ${
              selected === cat
                ? 'bg-primary-600 border-primary-600 text-white shadow-md shadow-primary-500/15'
                : 'bg-white dark:bg-dark-900 border-slate-200 dark:border-dark-800 text-slate-600 dark:text-dark-400 hover:border-primary-400'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 max-w-4xl mx-auto">
        {filtered.map((skill, idx) => {
          const Icon = getIcon(skill.name);
          return (
            <motion.div
              layout
              key={skill.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              whileHover={{ y: -4 }}
              className="bg-white/80 dark:bg-dark-900/50 backdrop-blur-md border border-slate-200/50 dark:border-dark-800/40 rounded-xl p-5 flex flex-col items-center text-center gap-3 group cursor-default transition-shadow hover:shadow-lg hover:shadow-primary-500/8"
            >
              {/* Icon */}
              <div className="p-3 rounded-xl bg-primary-50 dark:bg-primary-950/20 text-primary-500 dark:text-primary-400 group-hover:scale-110 transition-transform duration-300">
                <Icon className="text-3xl" />
              </div>

              {/* Name */}
              <h4 className="text-sm font-bold text-slate-800 dark:text-white leading-tight">{skill.name}</h4>

              {/* Percentage ring */}
              <div className="relative w-14 h-14 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-100 dark:text-dark-800"
                    strokeWidth="3" stroke="currentColor" fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <motion.path
                    initial={{ strokeDasharray: '0, 100' }}
                    whileInView={{ strokeDasharray: `${skill.percentage}, 100` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="text-primary-500"
                    strokeWidth="3" strokeLinecap="round" stroke="currentColor" fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <span className="absolute text-[11px] font-bold text-slate-700 dark:text-dark-300">
                  {skill.percentage}%
                </span>
              </div>

              {/* Level badge */}
              <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${LEVEL_COLOR[skill.level] || 'text-slate-500 bg-slate-100 dark:bg-dark-800'}`}>
                {skill.level}
              </span>
            </motion.div>
          );
        })}
      </motion.div>

    </div>
  );
}
