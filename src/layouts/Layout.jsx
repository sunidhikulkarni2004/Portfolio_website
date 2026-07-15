import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiSun, FiMoon, FiMenu, FiX, FiArrowUp,
  FiGithub, FiLinkedin, FiMail,
} from 'react-icons/fi';
import { useTheme } from '../contexts/ThemeContext';
import { PERSONAL_INFO } from '../data/personalData';

export default function Layout() {
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) setScrollProgress((window.scrollY / totalScroll) * 100);
      setScrolled(window.scrollY > 20);
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Certifications', path: '/certifications' },
    { name: 'Resume', path: '/resume' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-dark-950 text-slate-900 dark:text-dark-50 transition-colors duration-300">

      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-primary-500 via-violet-500 to-accent-500 z-50 transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Header */}
      <header className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 dark:bg-dark-950/80 backdrop-blur-md border-b border-slate-200/50 dark:border-dark-800/30 py-3 shadow-sm'
          : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="font-black text-xl tracking-tight text-slate-900 dark:text-white">
            Sunidhi<span className="text-primary-500">.</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-7">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-primary-500 relative py-1 ${
                    isActive ? 'text-primary-500' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-primary-500"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-slate-200 dark:border-dark-800 bg-white/50 dark:bg-dark-900/50 hover:bg-slate-100 dark:hover:bg-dark-800 text-slate-600 dark:text-slate-300 transition-colors"
              aria-label="Toggle theme"
            >
              {isDark ? <FiSun className="text-amber-400" /> : <FiMoon className="text-indigo-500" />}
            </button>
          </nav>

          {/* Mobile controls */}
          <div className="flex items-center space-x-3 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-slate-200 dark:border-dark-800 bg-white/50 dark:bg-dark-900/50 text-slate-600 dark:text-slate-300"
              aria-label="Toggle theme"
            >
              {isDark ? <FiSun className="text-amber-400" /> : <FiMoon className="text-indigo-500" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-900"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[60px] left-0 w-full bg-white dark:bg-dark-950 border-b border-slate-200 dark:border-dark-800 shadow-lg z-30 py-6 px-6 md:hidden"
          >
            <nav className="flex flex-col space-y-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`py-2.5 px-4 rounded-lg text-sm font-semibold hover:bg-slate-50 dark:hover:bg-dark-900/50 transition-colors ${
                      isActive
                        ? 'text-primary-500 bg-primary-50/50 dark:bg-primary-950/20'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Content */}
      <main className="flex-grow pt-24 pb-16 max-w-7xl mx-auto w-full px-6 md:px-12 grid-bg">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-dark-950 border-t border-slate-200 dark:border-dark-900 py-10 px-6 md:px-12 transition-colors">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-black text-lg text-slate-800 dark:text-white">
              Sunidhi R Kulkarni
            </h3>
            <p className="text-sm text-slate-500 dark:text-dark-400 mt-1">Frontend Developer · AI/ML Enthusiast</p>
          </div>

          <div className="flex gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank" rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-dark-900 dark:hover:bg-dark-800 text-slate-600 dark:text-dark-300 transition-colors"
              aria-label="GitHub"
            >
              <FiGithub />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank" rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-dark-900 dark:hover:bg-dark-800 text-slate-600 dark:text-dark-300 transition-colors"
              aria-label="LinkedIn"
            >
              <FiLinkedin />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-dark-900 dark:hover:bg-dark-800 text-slate-600 dark:text-dark-300 transition-colors"
              aria-label="Email"
            >
              <FiMail />
            </a>
          </div>

          <p className="text-xs text-slate-400 dark:text-dark-500 text-center md:text-right">
            © {new Date().getFullYear()} Sunidhi R Kulkarni. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Back to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 z-40 p-3.5 rounded-full bg-primary-600 hover:bg-primary-700 text-white shadow-lg shadow-primary-500/20 hover:-translate-y-1 transition-all duration-300"
            aria-label="Scroll to top"
          >
            <FiArrowUp className="text-xl" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
