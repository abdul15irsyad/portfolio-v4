'use client';
import './fullscreen-carouse.css';

import { Carousel } from '@mantine/carousel';
import { Container } from '@mantine/core';
import { IconChevronLeft, IconChevronRight, IconX } from '@tabler/icons-react';
import Image from 'next/image';
import { useEffect } from 'react';
interface Props {
  images: {
    src: string;
    alt: string;
  }[];
  title?: string;
  defaultActiveIndex?: number;
  onClose: () => void;
}
export const FullscreenCarousel = ({
  images,
  title,
  defaultActiveIndex,
  onClose,
}: Props) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);
  const hasMany = images.length > 1;
  return (
    <div className='fullscreen-carousel' role='dialog' aria-modal='true'>
      <Container size='xl' px='0.75rem' w='100%' ta='center'>
        {title && <h2 className='title'>{title}</h2>}
        <Carousel
          classNames={{
            slide: 'fullscreen-carousel-slide',
            control: 'fullscreen-carousel-control',
            controls: 'fullscreen-carousel-controls',
            indicators: 'fullscreen-carousel-indicators',
            indicator: 'fullscreen-carousel-indicator',
          }}
          initialSlide={defaultActiveIndex ?? 0}
          emblaOptions={{ loop: hasMany }}
          withControls={hasMany}
          withIndicators={hasMany}
          controlSize={40}
          previousControlIcon={<IconChevronLeft size={40} />}
          nextControlIcon={<IconChevronRight size={40} />}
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
                  loading='eager'
                />
              </div>
            </Carousel.Slide>
          ))}
        </Carousel>
        <button
          type='button'
          className='fullscreen-carousel-close'
          aria-label='close'
          onClick={onClose}
        >
          <IconX size={20} />
        </button>
      </Container>
    </div>
  );
};
