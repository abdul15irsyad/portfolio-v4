'use client';
import { AnimatePresence, motion } from 'motion/react';
import { ReactNode, useEffect, useRef } from 'react';

import {
  GRID_STAGGER,
  GRID_STAGGER_MAX_ITEMS,
  gridItem,
} from '@/lib/motion/variants';

type AnimatedListProps<T> = {
  items: T[];
  getKey: (item: T) => string;
  renderItem: (item: T) => ReactNode;
  /** Class for each item wrapper, e.g. grid column classes. */
  itemClassName?: string;
};

/**
 * Animates a filtered or paginated list:
 * - on first appearance, items fade in one after another (first 6 only);
 * - afterwards, removed items fade out and the rest slide into place.
 *
 * Renders no wrapper element: the parent must be `position: relative` so
 * exiting items (popped out of the layout) stay positioned correctly.
 */
export const AnimatedList = <T,>({
  items,
  getKey,
  renderItem,
  itemClassName,
}: AnimatedListProps<T>) => {
  const isFirstAppearance = useRef(true);
  useEffect(() => {
    isFirstAppearance.current = false;
  }, []);
  return (
    <AnimatePresence mode='popLayout'>
      {items.map((item, index) => (
        <motion.div
          key={getKey(item)}
          layout
          className={itemClassName}
          {...gridItem(
            isFirstAppearance.current
              ? Math.min(index, GRID_STAGGER_MAX_ITEMS) * GRID_STAGGER
              : 0,
          )}
        >
          {renderItem(item)}
        </motion.div>
      ))}
    </AnimatePresence>
  );
};
