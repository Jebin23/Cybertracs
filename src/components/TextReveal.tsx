import { useRef } from 'react';
import { motion, useInView, type Variants } from 'motion/react';

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  highlightWords?: string[];
  highlightClass?: string;
}

export function TextReveal({
  text,
  className = '',
  delay = 0,
  as: Component = 'h2',
  highlightWords = [],
  highlightClass = 'text-cyan-400',
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px -10% 0px' });

  const words = text.split(' ');

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: delay,
      },
    },
  };

  const wordVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 18,
      filter: 'blur(4px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.45,
        ease: 'easeOut',
      },
    },
  };

  return (
    <Component className={className} ref={ref as any}>
      <motion.span
        className="inline-block"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {words.map((word, idx) => {
          const cleanWord = word.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
          const isHighlighted = highlightWords.some(
            (hw) => hw.toLowerCase() === cleanWord
          );

          return (
            <motion.span
              key={idx}
              variants={wordVariants}
              className={`inline-block mr-[0.28em] ${isHighlighted ? highlightClass : ''}`}
            >
              {word}
            </motion.span>
          );
        })}
      </motion.span>
    </Component>
  );
}

const pContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (delay: number = 0.1) => ({
    opacity: 1,
    transition: {
      staggerChildren: 0.018,
      delayChildren: delay,
    },
  }),
};

const pWordVariants: Variants = {
  hidden: { opacity: 0.15, y: 8, filter: 'blur(2px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.35, ease: 'easeOut' },
  },
};

export function ParagraphReveal({
  text,
  className = '',
  delay = 0.1,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-5% 0px -5% 0px' });

  const words = text.split(' ');

  return (
    <p ref={ref} className={className}>
      <motion.span
        className="inline"
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        custom={delay}
        variants={pContainerVariants}
      >
        {words.map((word, i) => (
          <motion.span
            key={i}
            className="inline-block mr-[0.24em]"
            variants={pWordVariants}
          >
            {word}
          </motion.span>
        ))}
      </motion.span>
    </p>
  );
}
