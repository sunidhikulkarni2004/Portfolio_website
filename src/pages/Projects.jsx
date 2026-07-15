import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../data/personalData';
import { FiGithub, FiExternalLink, FiSearch, FiCode, FiCalendar } from 'react-icons/fi';

const TAGS = ['All', 'Python', 'AI/ML', 'Full Stack', 'JavaScript', 'React'];

export default function Projects() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [tag, setTag] = useState('All');

  const filtered = PROJECTS.filter(p => {
    const matchSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.shortDescription.toLowerCase().includes(search.toLowerCase()) ||
      p.techStack.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchTag = tag === 'All' || p.categories?.includes(tag) || p.techStack.some(t => t === tag);
    return matchSearch && matchTag;
  });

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
          My <span className="bg-gradient-to-r from-primary-500 via-violet-500 to-accent-500 bg-clip-text text-transparent">Projects</span>
        </motion.h2>
        <p className="text-slate-500 dark:text-dark-400 max-w-lg mx-auto text-sm sm:text-base">
          A showcase of real-world applications, AI/ML systems, and web projects I've built.
        </p>
        <div className="h-1 w-20 bg-gradient-to-r from-primary-500 to-accent-500 rounded mx-auto" />
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between max-w-4xl mx-auto">
        <div className="relative w-full md:max-w-sm">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
          <input
            type="text"
            placeholder="Search by title, tech..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
          />
        </div>
        <div className="flex flex-wrap gap-2 justify-center">
          {TAGS.map(t => (
            <button
              key={t}
              onClick={() => setTag(t)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                tag === t
                  ? 'bg-primary-600 border-primary-600 text-white shadow-sm'
                  : 'bg-white dark:bg-dark-900 border-slate-200 dark:border-dark-800 text-slate-600 dark:text-dark-400 hover:border-primary-400'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Project Cards */}
      {filtered.length > 0 ? (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 max-w-6xl mx-auto">
          <AnimatePresence>
            {filtered.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -5 }}
                onClick={() => navigate(`/projects/${project.id}`)}
                className="bg-white/80 dark:bg-dark-900/50 backdrop-blur-md border border-slate-200/50 dark:border-dark-800/40 rounded-xl overflow-hidden cursor-pointer group hover:shadow-xl hover:shadow-primary-500/8 transition-all duration-300 flex flex-col"
              >
                {/* Thumbnail */}
                <div className="h-48 relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {project.featured && (
                    <span className="absolute top-3 left-3 bg-accent-500 text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow">
                      Featured
                    </span>
                  )}
                  <div className="absolute bottom-3 right-3 bg-slate-900/70 backdrop-blur-sm text-white text-[10px] font-semibold px-2 py-0.5 rounded flex items-center gap-1">
                    <FiCalendar className="text-[10px]" /> {project.completionDate}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col gap-3 flex-grow">
                  <h3 className="text-base font-bold text-slate-800 dark:text-white group-hover:text-primary-500 transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-dark-400 line-clamp-2 leading-relaxed">
                    {project.shortDescription}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {project.techStack.slice(0, 3).map(t => (
                      <span key={t} className="text-[10px] font-semibold px-2 py-0.5 bg-slate-100 dark:bg-dark-800 text-slate-600 dark:text-dark-400 rounded-md">
                        {t}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="text-[10px] font-semibold px-2 py-0.5 bg-primary-50 dark:bg-primary-950/20 text-primary-600 dark:text-primary-400 rounded-md">
                        +{project.techStack.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Links */}
                  <div
                    className="flex justify-between items-center pt-3 border-t border-slate-100 dark:border-dark-800"
                    onClick={e => e.stopPropagation()}
                  >
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer"
                      className="text-xs font-semibold flex items-center gap-1.5 text-slate-500 hover:text-primary-500 transition-colors">
                      <FiGithub /> Code
                    </a>
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer"
                      className="text-xs font-semibold flex items-center gap-1.5 text-primary-500 hover:text-primary-600 transition-colors">
                      <FiExternalLink /> Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="text-center py-16">
          <FiCode className="text-5xl text-slate-300 dark:text-dark-700 mx-auto mb-4" />
          <h4 className="text-lg font-bold text-slate-700 dark:text-dark-300">No Projects Found</h4>
          <p className="text-sm text-slate-400 mt-1">Try a different search term or filter.</p>
        </div>
      )}
    </div>
  );
}
