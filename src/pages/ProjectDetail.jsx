import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PROJECTS } from '../data/personalData';
import {
  FiArrowLeft, FiGithub, FiExternalLink, FiAlertTriangle,
  FiList, FiCpu, FiSliders, FiTrendingUp, FiBookOpen,
} from 'react-icons/fi';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = PROJECTS.find(p => p.id === id);

  if (!project) {
    return (
      <div className="text-center py-20 space-y-5">
        <FiAlertTriangle className="text-6xl text-red-500 mx-auto" />
        <h3 className="text-2xl font-bold text-slate-800 dark:text-white">Project Not Found</h3>
        <p className="text-slate-500">This project doesn't exist or has been removed.</p>
        <Link to="/projects" className="inline-flex items-center gap-2 text-primary-500 hover:underline font-semibold">
          <FiArrowLeft /> Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-10 py-6 max-w-5xl mx-auto">

      {/* Back button */}
      <button
        onClick={() => navigate('/projects')}
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-primary-500 transition-colors"
      >
        <FiArrowLeft /> Back to Projects
      </button>

      {/* Title */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
            {project.title}
          </h1>
          {project.featured && (
            <span className="bg-accent-500 text-white text-[10px] font-extrabold uppercase px-3 py-1 rounded-full">
              Featured
            </span>
          )}
        </div>
        <p className="text-sm text-slate-400 dark:text-dark-500 font-medium">{project.period}</p>
        <p className="text-base text-slate-600 dark:text-dark-300 max-w-3xl">{project.shortDescription}</p>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map(t => (
            <span key={t} className="text-xs font-semibold px-3 py-1 bg-primary-50 dark:bg-primary-950/20 text-primary-600 dark:text-primary-400 rounded-full border border-primary-200/50 dark:border-primary-800/30">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Banner Image */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full h-[280px] sm:h-[400px] rounded-2xl overflow-hidden shadow-xl border border-slate-200/50 dark:border-dark-800/40"
      >
        <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
      </motion.div>

      {/* Main Grid */}
      <div className="grid md:grid-cols-12 gap-8 items-start">

        {/* Left — Details */}
        <div className="md:col-span-8 space-y-6">

          <div className="bg-white/80 dark:bg-dark-900/50 backdrop-blur-md border border-slate-200/50 dark:border-dark-800/40 rounded-xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <FiList className="text-primary-500" /> Project Overview
            </h3>
            <p className="text-slate-600 dark:text-dark-300 text-sm leading-relaxed whitespace-pre-line">
              {project.description}
            </p>
          </div>

          {project.features && project.features.length > 0 && (
            <div className="bg-white/80 dark:bg-dark-900/50 backdrop-blur-md border border-slate-200/50 dark:border-dark-800/40 rounded-xl p-6 space-y-4">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <FiCpu className="text-primary-500" /> Key Features
              </h3>
              <ul className="grid sm:grid-cols-2 gap-3">
                {project.features.map((f, i) => (
                  <li key={i} className="flex gap-2.5 items-start text-sm text-slate-600 dark:text-dark-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.challenges && (
            <div className="bg-white/80 dark:bg-dark-900/50 backdrop-blur-md border border-l-4 border-amber-400 dark:border-amber-500/60 border-slate-200/50 dark:border-dark-800/40 rounded-xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <FiSliders className="text-amber-500" /> Challenges & Solutions
              </h3>
              <p className="text-sm text-slate-600 dark:text-dark-300 leading-relaxed">{project.challenges}</p>
            </div>
          )}

          {project.learned && (
            <div className="bg-white/80 dark:bg-dark-900/50 backdrop-blur-md border border-slate-200/50 dark:border-dark-800/40 rounded-xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <FiBookOpen className="text-accent-500" /> What I Learned
              </h3>
              <p className="text-sm text-slate-600 dark:text-dark-300 leading-relaxed">{project.learned}</p>
            </div>
          )}

          {project.publication && (
            <div className="bg-amber-50 dark:bg-amber-950/10 border border-amber-200 dark:border-amber-800/30 rounded-xl p-5 text-sm text-amber-800 dark:text-amber-300 font-medium">
              📄 {project.publication}
            </div>
          )}
        </div>

        {/* Right — Actions + Meta */}
        <div className="md:col-span-4 space-y-6">

          <div className="bg-white/80 dark:bg-dark-900/50 backdrop-blur-md border border-slate-200/50 dark:border-dark-800/40 rounded-xl p-5 space-y-3 text-center">
            <h4 className="font-bold text-slate-800 dark:text-white">Project Links</h4>
            <div className="flex flex-col gap-3">
              <a href={project.liveLink} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl text-sm transition-all">
                <FiExternalLink /> Live Demo
              </a>
              <a href={project.githubLink} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-primary-500 text-primary-500 font-semibold rounded-xl text-sm hover:bg-primary-500/10 transition-all">
                <FiGithub /> Source Code
              </a>
            </div>
            <p className="text-[11px] text-slate-400">Completed: {project.completionDate}</p>
          </div>

          {project.architecture && (
            <div className="bg-white/80 dark:bg-dark-900/50 backdrop-blur-md border border-slate-200/50 dark:border-dark-800/40 rounded-xl p-5 space-y-2">
              <h4 className="font-bold text-slate-800 dark:text-white text-sm">Architecture</h4>
              <p className="text-xs text-slate-500 dark:text-dark-400 leading-relaxed">{project.architecture}</p>
            </div>
          )}

          {project.futureImprovements && (
            <div className="bg-white/80 dark:bg-dark-900/50 backdrop-blur-md border border-slate-200/50 dark:border-dark-800/40 rounded-xl p-5 space-y-2">
              <h4 className="font-bold text-slate-800 dark:text-white flex items-center gap-2 text-sm">
                <FiTrendingUp className="text-accent-500" /> Roadmap
              </h4>
              <p className="text-xs text-slate-500 dark:text-dark-400 leading-relaxed">{project.futureImprovements}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
