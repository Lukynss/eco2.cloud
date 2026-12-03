import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export function EditorialLine({ children, delay = 0, className = '' }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span
      className={`block overflow-hidden pt-[0.18em] pb-[0.22em] -mt-[0.18em] -mb-[0.22em] ${className}`}
    >
      <motion.span
        className="block"
        initial={{ y: '132%' }}
        animate={{ y: '0%' }}
        transition={{
          duration: 0.72,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function EditorialFade({
  children,
  delay = 0,
  y = 14,
  inView = true,
  className = '',
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? undefined : { opacity: 1, y: 0 }}
      whileInView={inView ? { opacity: 1, y: 0 } : undefined}
      viewport={inView ? { once: true, amount: 0.2 } : undefined}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
