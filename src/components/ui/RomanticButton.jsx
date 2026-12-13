"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function RomanticButton({
  children,
  onClick,
  icon: Icon,
  iconPosition = "right",
  variant = "primary",
  ariaLabel,
  className = "",
}) {
  const shouldReduceMotion = useReducedMotion();

  const baseStyles =
    "group relative inline-flex min-h-[50px] min-w-[210px] items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-pink focus-visible:ring-offset-2 focus-visible:ring-offset-ivory sm:text-base";

  const variants = {
    primary:
      "bg-soft-pink text-deep-text shadow-romantic hover:bg-primary-pink hover:text-white hover:shadow-romantic-hover border border-primary-pink/30",
    subtle:
      "bg-white/80 text-deep-text border border-champagne-gold/50 hover:bg-soft-pink/60 hover:border-primary-pink/40",
  };

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      whileHover={shouldReduceMotion ? {} : { scale: 1.025, y: -1 }}
      whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {Icon && iconPosition === "left" && (
        <Icon
          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
          strokeWidth={1.8}
          aria-hidden="true"
        />
      )}
      <span>{children}</span>
      {Icon && iconPosition === "right" && (
        <Icon
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          strokeWidth={1.8}
          aria-hidden="true"
        />
      )}
    </motion.button>
  );
}