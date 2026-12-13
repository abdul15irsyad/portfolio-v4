'use client';
import { Button } from '@mantine/core';
import { IconChevronLeft } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';

import { capitalize } from '@/utils/change-case';
export const BackButton = () => {
  const { t } = useTranslation();
  const router = useRouter();
  return (
    <Button
      variant='outline'
      color='gray'
      leftSection={<IconChevronLeft size='1em' />}
      onClick={() => router.back()}
    >
      {capitalize(t('back'))}
    </Button>
  );
};
