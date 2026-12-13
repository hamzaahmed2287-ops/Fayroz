"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function FadeUp({
  children,
  delay = 0,
  duration = 0.45,
  yOffset = 10,
  className = "",
}) {
  const [mounted, setMounted] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  if (!mounted) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={reduced ? { opacity: 1 } : { opacity: 0.01, y: yOffset }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduced ? 0.15 : duration,
        delay: reduced ? 0 : Math.min(delay, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function GentleScaleIn({
  children,
  delay = 0,
  duration = 0.4,
  className = "",
}) {
  const [mounted, setMounted] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  if (!mounted) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={reduced ? { opacity: 1 } : { opacity: 0.01, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: reduced ? 0.15 : duration,
        delay: reduced ? 0 : Math.min(delay, 0.15),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}