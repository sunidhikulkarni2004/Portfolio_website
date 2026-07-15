import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';

// Layout
import Layout from './layouts/Layout';

// Public Pages (lazy-loaded for performance)
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Resume from './pages/Resume';
import Certifications from './pages/Certifications';
import Contact from './pages/Contact';

// 404
function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
      <h2 className="text-7xl font-black text-primary-500">404</h2>
      <h3 className="text-2xl font-bold text-slate-800 dark:text-white">Page Not Found</h3>
      <p className="text-slate-500 dark:text-dark-400 max-w-sm">
        The page you're looking for doesn't exist.
      </p>
      <a href="/" className="text-primary-500 hover:underline font-semibold">← Go Home</a>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="skills" element={<Skills />} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/:id" element={<ProjectDetail />} />
            <Route path="resume" element={<Resume />} />
            <Route path="certifications" element={<Certifications />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
