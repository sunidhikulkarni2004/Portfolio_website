import React from 'react';
import { motion } from 'framer-motion';

export default function Card({
  children,
  className = '',
  hoverEffect = true,
  glass = true,
  onClick,
  animate = true,
  delay = 0,
  ...props
}) {
  const CardContainer = onClick ? motion.div : 'div';
  
  const baseClasses = `rounded-xl p-6 ${
    glass 
      ? 'bg-white/80 dark:bg-dark-900/50 backdrop-blur-md border border-slate-200/50 dark:border-dark-800/40' 
      : 'bg-white dark:bg-dark-900 border border-slate-200 dark:border-dark-800 shadow-sm'
  } ${
    hoverEffect && onClick
      ? 'cursor-pointer hover:shadow-lg hover:shadow-primary-500/5 dark:hover:shadow-primary-500/10'
      : ''
  } transition-all duration-300`;

  const motionProps = onClick ? {
    whileHover: { y: -4 },
    whileTap: { scale: 0.98 },
    onClick
  } : {};

  if (animate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-20px' }}
        transition={{ duration: 0.5, delay }}
        className="w-full"
      >
        <CardContainer className={`${baseClasses} ${className}`} {...motionProps} {...props}>
          {children}
        </CardContainer>
      </motion.div>
    );
  }

  return (
    <CardContainer className={`${baseClasses} ${className}`} {...motionProps} {...props}>
      {children}
    </CardContainer>
  );
}
