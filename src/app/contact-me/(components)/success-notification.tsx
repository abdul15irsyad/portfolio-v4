import './success-notification.css';

import { CloseButton, Flex } from '@mantine/core';
import Image from 'next/image';

import { capitalize } from '@/utils/change-case';
export const SuccessNotification = ({
  message,
  onClose,
}: {
  message?: string;
  onClose?: () => void;
}) => {
  return (
    <Flex
      className='success-notification'
      justify='center'
      align='center'
      gap={{ base: '1rem', sm: '1.5rem' }}
      p='1.5rem'
    >
      <Image
        src='/images/mail-success.png'
        alt='success message icon'
        width={600}
        height={100}
        className='success-notification-img'
      />
      <h6 className='success-notification-text'>{capitalize(message ?? '')}</h6>
      {onClose && (
        <CloseButton
          className='success-notification-close'
          aria-label='Close alert'
          onClick={onClose}
        />
      )}
    </Flex>
  );
};
