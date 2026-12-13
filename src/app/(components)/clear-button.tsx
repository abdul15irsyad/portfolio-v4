'use client';
import { Button } from '@mantine/core';
import { IconTrash } from '@tabler/icons-react';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { capitalizeEachWord } from '@/utils/change-case';
export const ClearButton = ({
  onClick,
}: {
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}) => {
  const { t } = useTranslation();
  return (
    <Button
      variant='outline'
      color='red'
      size='xs'
      radius='md'
      leftSection={<IconTrash size='1em' />}
      onClick={onClick}
    >
      {capitalizeEachWord(t('clear-filter'))}
    </Button>
  );
};
