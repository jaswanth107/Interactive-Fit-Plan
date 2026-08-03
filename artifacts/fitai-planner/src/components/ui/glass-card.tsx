import * as React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  interactive?: boolean;
  intensity?: 'low' | 'medium' | 'high';
}

export function GlassCard({ 
  children, 
  className, 
  interactive = false, 
  intensity = 'medium',
  ...props 
}: GlassCardProps) {
  
  const intensityClasses = {
    low: 'bg-card/90 dark:bg-card/80 backdrop-blur-md',
    medium: 'bg-card/70 dark:bg-card/60 backdrop-blur-xl border border-white/40 dark:border-white/10',
    high: 'bg-card/40 dark:bg-card/30 backdrop-blur-2xl border border-white/60 dark:border-white/20 shadow-xl'
  };
  
  const Component = interactive ? motion.div : 'div';
  
  const interactionProps = interactive ? {
    whileHover: { y: -4, scale: 1.01 },
    whileTap: { scale: 0.98 },
    transition: { type: "spring", stiffness: 400, damping: 25 }
  } : {};

  return (
    <Component
      className={cn(
        'rounded-2xl overflow-hidden',
        intensityClasses[intensity],
        interactive && 'cursor-pointer hover:shadow-lg transition-shadow',
        className
      )}
      {...interactionProps}
      {...(props as any)}
    >
      {children}
    </Component>
  );
}
