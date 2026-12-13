/* eslint-disable @next/next/no-img-element */
import { IconX } from '@tabler/icons-react';
import { MouseEvent, SetStateAction } from 'react';

import styles from './image-preview.module.css';

export type Modal = {
  show?: boolean;
  image?: string;
  size?: 'sm' | 'md' | 'lg';
  caption?: string;
};

type Prop = {
  modal: Modal;
  setModal: (value: SetStateAction<Modal>) => void;
};

const ImagePreview = ({ modal, setModal }: Prop) => {
  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    const tagName = (e.target as HTMLElement).tagName.toLowerCase();
    if (!['img', 'h6'].includes(tagName)) {
      setModal({ ...modal, show: false });
      document.body.style.overflow = 'auto';
    }
  };
  return (
    <div
      className={styles['image-preview']}
      style={{ display: `${modal.show ? 'flex' : 'none'}` }}
      onClick={handleClick}
    >
      <IconX className={styles.close} size={48} stroke={1.5} />
      <img
        src={modal.image!}
        className={styles[modal.size ?? 'lg']}
        alt={modal.caption!}
      />
      {modal.caption && <h6>{modal.caption}</h6>}
    </div>
  );
};

export default ImagePreview;
