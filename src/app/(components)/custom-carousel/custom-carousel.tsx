'use client';
import './custom-carousel.css';

import { Carousel } from '@mantine/carousel';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import Image from 'next/image';
import { ReactNode } from 'react';
interface Props {
  images: {
    src: string;
    alt: string;
  }[];
  loading?: 'lazy' | 'eager';
  action?: ReactNode;
  activeIndex: number;
  setActiveIndex: (index: number) => void;
}
export const CustomCarousel = ({
  images,
  loading,
  action,
  activeIndex,
  setActiveIndex,
}: Props) => {
  const hasMany = images.length > 1;
  return (
    <Carousel
      className='custom-carousel'
      classNames={{
        slide: 'custom-carousel-slide',
        control: 'custom-carousel-control',
        indicators: 'custom-carousel-indicators',
        indicator: 'custom-carousel-indicator',
      }}
      initialSlide={activeIndex}
      onSlideChange={setActiveIndex}
      emblaOptions={{ loop: hasMany }}
      withControls={hasMany}
      withIndicators={hasMany}
      controlsOffset={0}
      previousControlIcon={<IconChevronLeft size={24} />}
      nextControlIcon={<IconChevronRight size={24} />}
      previousControlProps={{ 'aria-label': 'previous image' }}
      nextControlProps={{ 'aria-label': 'next image' }}
    >
      {images.map(({ src, alt }) => (
        <Carousel.Slide key={src}>
          <div className='img-wrapper'>
            <Image
              src={src}
              alt={alt}
              width={1080}
              height={1080}
              loading={loading ?? 'eager'}
            />
            {action && <div className='custom-carousel-action'>{action}</div>}
          </div>
        </Carousel.Slide>
      ))}
    </Carousel>
  );
};
