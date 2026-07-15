import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiGithub, FiLinkedin, FiMail, FiDownload, FiMapPin } from 'react-icons/fi';
import { PERSONAL_INFO } from '../data/personalData';
import profilePhoto from '../assets/profile.png';

export default function Home() {
  const roles = PERSONAL_INFO.heroRoles;
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const typingSpeed = isDeleting ? 50 : 100;

  // Typing animation
  useEffect(() => {
    const fullRole = roles[currentRoleIndex];
    let timer;

    if (!isDeleting && currentText === fullRole) {
      timer = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timer = setTimeout(() => {
        setCurrentText(
          isDeleting
            ? fullRole.substring(0, currentText.length - 1)
            : fullRole.substring(0, currentText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex]);

  return (
    <div className="min-h-[85vh] flex flex-col lg:flex-row items-center justify-between gap-14 py-10 relative overflow-hidden">

      {/* Background decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary-500/8 dark:bg-primary-500/5 blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-accent-500/8 dark:bg-accent-500/5 blur-3xl -z-10" />

      {/* ── LEFT: Text Content ── */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="flex-1 space-y-6 text-center lg:text-left z-10 max-w-2xl mx-auto lg:mx-0"
      >
        {/* Location badge */}
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-dark-400 bg-slate-100 dark:bg-dark-900 border border-slate-200 dark:border-dark-800 px-3 py-1.5 rounded-full">
          <FiMapPin className="text-primary-500" />
          {PERSONAL_INFO.location}
        </div>

        {/* Name */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-slate-900 dark:text-white">
          Hi, I'm{' '}
          <span className="bg-gradient-to-r from-primary-500 via-violet-500 to-accent-500 bg-clip-text text-transparent">
            Sunidhi
          </span>
          <br />
          <span className="text-slate-800 dark:text-slate-100">R Kulkarni</span>
        </h1>

        {/* Typing Role */}
        <div className="flex items-center justify-center lg:justify-start h-10 text-xl sm:text-2xl font-bold text-slate-600 dark:text-dark-300">
          <span className="text-primary-500 border-r-2 border-primary-500 pr-1">
            {currentText}
          </span>
        </div>

        {/* Summary */}
        <p className="text-base sm:text-lg text-slate-500 dark:text-dark-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
          {PERSONAL_INFO.profileSummary}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-3 justify-center lg:justify-start pt-2">
          <a
            href={PERSONAL_INFO.resumeUrl}
            download
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl shadow-lg shadow-primary-500/20 transition-all hover:-translate-y-0.5 text-sm"
          >
            <FiDownload />
            Download Resume
          </a>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary-500 text-primary-500 dark:text-primary-400 font-semibold rounded-xl hover:bg-primary-500/10 transition-all hover:-translate-y-0.5 text-sm"
          >
            View Projects
            <FiArrowRight />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 dark:bg-dark-900 text-slate-700 dark:text-dark-300 border border-slate-200 dark:border-dark-800 font-semibold rounded-xl hover:bg-slate-200 dark:hover:bg-dark-800 transition-all hover:-translate-y-0.5 text-sm"
          >
            Contact Me
          </Link>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-4 justify-center lg:justify-start pt-2">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Connect</span>
          <a
            href={PERSONAL_INFO.github}
            target="_blank" rel="noopener noreferrer"
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-dark-900 text-slate-500 hover:text-primary-500 dark:text-dark-400 dark:hover:text-primary-400 transition-colors"
            aria-label="GitHub"
          >
            <FiGithub className="text-xl" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank" rel="noopener noreferrer"
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-dark-900 text-slate-500 hover:text-primary-500 dark:text-dark-400 dark:hover:text-primary-400 transition-colors"
            aria-label="LinkedIn"
          >
            <FiLinkedin className="text-xl" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-dark-900 text-slate-500 hover:text-primary-500 dark:text-dark-400 dark:hover:text-primary-400 transition-colors"
            aria-label="Email"
          >
            <FiMail className="text-xl" />
          </a>
        </div>
      </motion.div>

      {/* ── RIGHT: Profile Card ── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="flex-shrink-0 flex flex-col items-center gap-5 z-10"
      >
        {/* Profile photo — static, no rotation */}
        <div className="relative w-56 h-56 sm:w-64 sm:h-64">
          {/* Subtle gradient ring */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary-400 via-violet-400 to-accent-400 p-[3px]">
            <div className="w-full h-full rounded-full overflow-hidden bg-slate-200 dark:bg-dark-800">
              <img
                src={profilePhoto}
                alt="Sunidhi R Kulkarni"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Online indicator */}
          <span className="absolute bottom-3 right-3 w-4 h-4 bg-emerald-500 border-2 border-white dark:border-dark-950 rounded-full" />
        </div>

        {/* Name + role card below photo */}
        <div className="bg-white/80 dark:bg-dark-900/70 backdrop-blur-md border border-slate-200/50 dark:border-dark-800/40 rounded-2xl px-6 py-4 text-center shadow-lg shadow-slate-200/50 dark:shadow-dark-900/50">
          <p className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
            Sunidhi R Kulkarni
          </p>
          <p className="text-sm font-semibold text-primary-500 dark:text-primary-400 mt-0.5">
            Frontend Developer
          </p>
          <p className="text-xs text-slate-400 dark:text-dark-500 mt-1 flex items-center justify-center gap-1">
            <FiMapPin className="text-xs" />
            Karnataka, India
          </p>
        </div>

        {/* Floating "Available" badge */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
          className="flex items-center gap-2 bg-white/80 dark:bg-dark-900/70 border border-slate-200/50 dark:border-dark-800/40 backdrop-blur-sm px-4 py-2 rounded-full shadow-md text-xs font-semibold text-slate-700 dark:text-dark-300"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Open to Opportunities
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-1.5 opacity-30">
        <span className="text-[10px] font-bold uppercase tracking-widest">Scroll</span>
        <div className="w-5 h-8 border-2 border-slate-400 dark:border-dark-600 rounded-full flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-1.5 rounded-full bg-slate-500 dark:bg-dark-400"
          />
        </div>
      </div>
    </div>
  );
}
