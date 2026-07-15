import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/personalData';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi';

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    // Simulate a short send delay (no backend needed)
    await new Promise(r => setTimeout(r, 900));
    console.log('Contact form submission:', data);
    toast.success("Thanks for reaching out! I'll get back to you soon.", {
      position: 'top-right', autoClose: 5000, theme: 'colored',
    });
    reset();
    setLoading(false);
  };

  const contactItems = [
    { icon: FiMail, label: 'Email', value: PERSONAL_INFO.email, href: `mailto:${PERSONAL_INFO.email}` },
    { icon: FiPhone, label: 'Phone', value: PERSONAL_INFO.phone, href: `tel:${PERSONAL_INFO.phone}` },
    { icon: FiMapPin, label: 'Location', value: PERSONAL_INFO.location, href: '#' },
  ];

  return (
    <div className="space-y-12 py-6 max-w-5xl mx-auto">
      <ToastContainer />

      {/* Header */}
      <div className="text-center md:text-left space-y-3">
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-extrabold tracking-tight"
        >
          Get In <span className="bg-gradient-to-r from-primary-500 via-violet-500 to-accent-500 bg-clip-text text-transparent">Touch</span>
        </motion.h2>
        <p className="text-slate-500 dark:text-dark-400 max-w-lg text-sm sm:text-base">
          Have a project idea, job opportunity, or just want to say hello? I'd love to hear from you!
        </p>
        <div className="h-1 w-20 bg-gradient-to-r from-primary-500 to-accent-500 rounded mx-auto md:mx-0" />
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-start">

        {/* Left: Contact Info */}
        <div className="md:col-span-5 space-y-5">
          <div className="bg-white/80 dark:bg-dark-900/50 backdrop-blur-md border border-slate-200/50 dark:border-dark-800/40 rounded-xl p-6 space-y-5">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">Contact Information</h3>

            <div className="space-y-3">
              {contactItems.map((item, i) => {
                const Icon = item.icon;
                return (
                  <a
                    key={i}
                    href={item.href}
                    className="flex items-center gap-4 p-3 rounded-xl border border-slate-100 dark:border-dark-800/40 hover:border-primary-500/20 hover:bg-slate-50 dark:hover:bg-dark-900/40 transition-all"
                  >
                    <div className="p-2.5 rounded-lg bg-primary-50 dark:bg-primary-950/20 text-primary-500">
                      <Icon className="text-lg" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{item.label}</p>
                      <p className="text-sm font-semibold text-slate-700 dark:text-dark-300">{item.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Social links */}
            <div className="flex gap-3 pt-2 border-t border-slate-100 dark:border-dark-800">
              <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 text-slate-600 dark:text-dark-400 hover:text-primary-500 hover:border-primary-400 text-sm font-semibold transition-all">
                <FiGithub /> GitHub
              </a>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 text-slate-600 dark:text-dark-400 hover:text-primary-500 hover:border-primary-400 text-sm font-semibold transition-all">
                <FiLinkedin /> LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <div className="md:col-span-7">
          <div className="bg-white/80 dark:bg-dark-900/50 backdrop-blur-md border border-slate-200/50 dark:border-dark-800/40 rounded-xl p-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>

              <div className="grid sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-500">Full Name *</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    {...register('name', { required: 'Name is required' })}
                    className={`w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-dark-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all ${errors.name ? 'border-red-400' : 'border-slate-200 dark:border-dark-800 focus:border-primary-500'}`}
                  />
                  {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-500">Email *</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email' }
                    })}
                    className={`w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-dark-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all ${errors.email ? 'border-red-400' : 'border-slate-200 dark:border-dark-800 focus:border-primary-500'}`}
                  />
                  {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-xs font-bold uppercase tracking-wider text-slate-500">Subject *</label>
                <input
                  id="subject"
                  type="text"
                  placeholder="What's this about?"
                  {...register('subject', { required: 'Subject is required' })}
                  className={`w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-dark-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all ${errors.subject ? 'border-red-400' : 'border-slate-200 dark:border-dark-800 focus:border-primary-500'}`}
                />
                {errors.subject && <p className="text-xs text-red-500">{errors.subject.message}</p>}
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-slate-500">Message *</label>
                <textarea
                  id="message"
                  rows="5"
                  placeholder="Tell me about your project or opportunity..."
                  {...register('message', { required: 'Message is required' })}
                  className={`w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-dark-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all resize-none ${errors.message ? 'border-red-400' : 'border-slate-200 dark:border-dark-800 focus:border-primary-500'}`}
                />
                {errors.message && <p className="text-xs text-red-500">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 disabled:opacity-60 text-white font-semibold rounded-xl shadow-md shadow-primary-500/20 transition-all text-sm"
              >
                {loading ? (
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : <FiSend />}
                {loading ? 'Sending...' : 'Send Message'}
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
