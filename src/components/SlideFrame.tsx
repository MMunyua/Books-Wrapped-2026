import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  eyebrow: string;
  title?: string;
  subtitle?: string;
};

export default function SlideFrame({ children, className = "", eyebrow, title, subtitle }: Props) {
  return (
    <motion.section
      className={`slide ${className}`}
      initial={{ opacity: 0, y: 22, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -18, scale: 0.985 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="slide-inner">
        <p className="eyebrow">{eyebrow}</p>
        {title && <h1 className="slide-title">{title}</h1>}
        {subtitle && <p className="slide-subtitle">{subtitle}</p>}
        {children}
      </div>
    </motion.section>
  );
}
