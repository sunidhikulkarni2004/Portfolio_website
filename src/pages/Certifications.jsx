import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CERTIFICATIONS } from '../data/personalData';
import { FiSearch, FiAward, FiCalendar, FiMaximize2, FiX, FiDownload } from 'react-icons/fi';

export default function Certifications() {
  const [search, setSearch] = useState('');
  const [active, setActive] = useState(null);

  const filtered = CERTIFICATIONS.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.organization.toLowerCase().includes(search.toLowerCase())
  );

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
          Licenses &{' '}
          <span className="bg-gradient-to-r from-primary-500 via-violet-500 to-accent-500 bg-clip-text text-transparent">
            Certifications
          </span>
        </motion.h2>
        <p className="text-slate-500 dark:text-dark-400 max-w-md mx-auto text-sm">
          Validated credentials earned from recognized technology organizations.
        </p>
        <div className="h-1 w-20 bg-gradient-to-r from-primary-500 to-accent-500 rounded mx-auto" />
      </div>

      {/* Search */}
      <div className="relative w-full max-w-sm mx-auto">
        <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
        <input
          type="text"
          placeholder="Search by title or organization..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
        />
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {filtered.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.07 }}
              className="bg-white/80 dark:bg-dark-900/50 backdrop-blur-md border border-slate-200/50 dark:border-dark-800/40 rounded-xl overflow-hidden group hover:shadow-lg hover:shadow-primary-500/8 transition-all flex flex-col"
            >
              {/* Thumbnail */}
              <div
                onClick={() => setActive(cert)}
                className="h-44 relative overflow-hidden bg-slate-100 dark:bg-dark-950 cursor-pointer"
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
                />
                <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 backdrop-blur-[1px] transition-all flex items-center justify-center">
                  <div className="p-3 rounded-full bg-white/90 text-slate-800 shadow">
                    <FiMaximize2 />
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="p-5 flex flex-col gap-2 flex-grow">
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary-500 flex items-center gap-1">
                  <FiAward /> {cert.organization}
                </span>
                <h3 className="text-sm font-bold text-slate-800 dark:text-white leading-snug">{cert.title}</h3>
                <div className="flex items-center gap-1 text-xs text-slate-400 dark:text-dark-500 mt-auto pt-3 border-t border-slate-100 dark:border-dark-800">
                  <FiCalendar /> Issued {cert.date}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-slate-400">
          <FiAward className="text-4xl mx-auto mb-3" />
          <p>No certificates matched your search.</p>
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="max-w-3xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={() => setActive(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/60 text-white hover:bg-slate-950 transition-colors z-10"
              >
                <FiX />
              </button>
              <div className="bg-black/40 flex items-center justify-center p-3">
                <img
                  src={active.image}
                  alt={active.title}
                  className="max-h-[70vh] w-auto object-contain rounded-lg"
                />
              </div>
              <div className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-950 border-t border-slate-900">
                <div>
                  <h4 className="font-bold text-white text-lg">{active.title}</h4>
                  <p className="text-sm text-slate-400">{active.organization} · {active.date}</p>
                </div>
                <a href={active.image} download target="_blank" rel="noopener noreferrer">
                  <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl text-sm transition-all">
                    <FiDownload /> Download
                  </button>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
