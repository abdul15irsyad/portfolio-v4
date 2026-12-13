'use client';
import { TextInput } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';
import { FormEvent } from 'react';
import { useTranslation } from 'react-i18next';

import { isNotEmpty } from '@/utils/validation.util';

import styles from './search-bar.module.css';
type SearchBarProps = {
  search: string;
  setSearch: (value: string) => void;
  setQuerySearch: (value: string) => void;
};
export const SearchBar = ({
  search,
  setSearch,
  setQuerySearch,
}: SearchBarProps) => {
  const { t } = useTranslation();
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isNotEmpty(search)) setQuerySearch(search);
  };
  return (
    <form onSubmit={handleSubmit} className={styles.form} role='search'>
      <TextInput
        name='search'
        radius='xl'
        size='md'
        classNames={{ input: styles.input }}
        leftSection={<IconSearch size='1em' />}
        placeholder={`${t('search-blog-title')}...`}
        aria-label={t('search-blog-title')}
        value={search ?? ''}
        onChange={(e) => setSearch(e.target.value)}
      />
    </form>
  );
};
