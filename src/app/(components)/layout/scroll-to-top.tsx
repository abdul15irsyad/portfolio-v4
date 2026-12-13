'use client';
import { IconChevronUp } from '@tabler/icons-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

import { EASE_OUT } from '@/lib/motion/variants';

import styles from './scroll-to-top.module.css';
const SHOW_AFTER_SCROLL_Y = 600;
export const ScrollToTop = () => {
  const [show, setShow] = useState(false);
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  useEffect(() => {
    const handleScroll = () =>
      setShow(document.documentElement.scrollTop > SHOW_AFTER_SCROLL_Y);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className={styles['scroll-to-top']}
          onClick={handleScrollTop}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
        >
          <div className={styles['button-scroll-to-top']}>
            <IconChevronUp size={24} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
