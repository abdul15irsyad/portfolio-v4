'use client';
import { HTMLMotionProps, motion } from 'motion/react';

import {
  fadeUp,
  fadeUpWithDelay,
  revealViewport,
  stagger,
} from '@/lib/motion/variants';

type RevealProps = HTMLMotionProps<'div'> & { delay?: number };

/** Fades and lifts its content in once, the first time it scrolls into view. */
export const Reveal = ({ delay = 0, ...props }: RevealProps) => (
  <motion.div
    initial='hidden'
    whileInView='visible'
    viewport={revealViewport}
    variants={delay ? fadeUpWithDelay(delay) : fadeUp}
    {...props}
  />
);

type RevealGroupProps = HTMLMotionProps<'div'> & {
  staggerChildren?: number;
  delayChildren?: number;
};

/**
 * Reveals its `RevealItem` descendants one after another when the group
 * scrolls into view. Items can be nested deeper than direct children.
 */
export const RevealGroup = ({
  staggerChildren,
  delayChildren,
  ...props
}: RevealGroupProps) => (
  <motion.div
    initial='hidden'
    whileInView='visible'
    viewport={revealViewport}
    variants={stagger(staggerChildren, delayChildren)}
    {...props}
  />
);

export const RevealItem = (props: HTMLMotionProps<'div'>) => (
  <motion.div variants={fadeUp} {...props} />
);
