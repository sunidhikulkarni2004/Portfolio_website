import React from 'react';

export default function Skeleton({
  variant = 'rect',
  className = '',
  count = 1
}) {
  const baseClasses = 'bg-slate-200 dark:bg-dark-800 animate-pulse rounded';

  const variants = {
    circle: 'rounded-full',
    text: 'h-4 w-full my-2',
    title: 'h-6 w-3/4 my-3',
    rect: 'h-32 w-full',
    card: 'h-64 w-full rounded-xl',
  };

  const items = Array.from({ length: count });

  if (count > 1) {
    return (
      <div className="space-y-2 w-full">
        {items.map((_, idx) => (
          <div
            key={idx}
            className={`${baseClasses} ${variants[variant]} ${className}`}
          />
        ))}
      </div>
    );
  }

  return (
    <div className={`${baseClasses} ${variants[variant]} ${className}`} />
  );
}

// Compound component for card loaders
export function SkeletonCard() {
  return (
    <div className="rounded-xl p-5 border border-slate-200/50 dark:border-dark-800/40 bg-white/50 dark:bg-dark-900/30 backdrop-blur-sm space-y-4">
      <Skeleton variant="rect" className="h-44 w-full rounded-lg" />
      <div className="space-y-2">
        <Skeleton variant="title" className="h-6 w-2/3" />
        <Skeleton variant="text" count={2} />
      </div>
      <div className="flex gap-2 pt-2">
        <Skeleton variant="rect" className="h-8 w-20 rounded-md" />
        <Skeleton variant="rect" className="h-8 w-20 rounded-md" />
      </div>
    </div>
  );
}
