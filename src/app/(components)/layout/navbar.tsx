'use client';
import {
  Box,
  Burger,
  Container,
  Drawer,
  Group,
  Tooltip,
  UnstyledButton,
} from '@mantine/core';
import dayjs from 'dayjs';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { navbarIconMenus, navbarMenus } from '@/data/navbar-menus.data';
import { capitalizeEachWord } from '@/utils/change-case';
const LANGUAGES = [
  { image: 'bahasa.jpg', lang: 'id', label: 'Bahasa' },
  { image: 'english.jpg', lang: 'en', label: 'English' },
];
export const Navbar = () => {
  const { t, i18n } = useTranslation();
  const rootPath = `/${usePathname().split('/')[1]}`;
  const [isShrunk, setIsShrunk] = useState<boolean>(false);
  const [show, setShow] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = document.documentElement.scrollTop;
      if (scrollTop > 50) setIsShrunk(true);
      else if (scrollTop <= 0) setIsShrunk(false);
      const currentScrollY = window.scrollY;
      setIsVisible(currentScrollY <= lastScrollY.current);
      lastScrollY.current = currentScrollY;
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const handleChangeLanguage = useCallback(
    (newLanguage: string) => {
      i18n.changeLanguage(newLanguage);
      dayjs.locale(newLanguage);
      setShow(false);
    },
    [i18n],
  );
  const close = () => setShow(false);

  const menuLinks = (
    <nav className='navbar-nav' aria-label='main'>
      {navbarMenus.map(({ href, label, logo, newTab }) => (
        <Link
          key={href}
          href={href!}
          target={newTab ? '_blank' : '_self'}
          className={`nav-link ${rootPath === href ? 'active' : ''}`}
          aria-current={rootPath === href ? 'page' : undefined}
          onClick={close}
        >
          {logo ? (
            <Image
              src={logo}
              alt={label}
              title={label}
              width={24}
              height={24}
            />
          ) : (
            capitalizeEachWord(t(label))
          )}
        </Link>
      ))}
    </nav>
  );

  const iconMenu = (
    <div className='navbar-nav navbar-icon-menu'>
      <Group gap={0} wrap='nowrap'>
        {LANGUAGES.map(({ image, lang, label }) => (
          <Tooltip key={lang} label={label} position='bottom' withArrow>
            <UnstyledButton
              aria-label={label}
              aria-pressed={i18n.language === lang}
              onClick={() => handleChangeLanguage(lang)}
            >
              <Image
                className={`nav-link-language ${i18n.language === lang ? 'active' : ''}`}
                src={`/country/${image}`}
                alt={label}
                width={120}
                height={120}
              />
            </UnstyledButton>
          </Tooltip>
        ))}
      </Group>
      {navbarIconMenus.map(({ href, label, logo, newTab, onClick }) =>
        href ? (
          <Link
            key={label}
            href={href}
            target={newTab ? '_blank' : '_self'}
            rel={newTab ? 'noopener noreferrer' : undefined}
            className='nav-link'
            aria-label={label}
          >
            {logo ? (
              <Image
                src={logo}
                alt={label}
                title={label}
                width={24}
                height={24}
              />
            ) : (
              label
            )}
          </Link>
        ) : (
          <UnstyledButton key={label} onClick={onClick} aria-label={label}>
            <Image
              className='nav-link-language'
              src={logo!}
              alt={label}
              title={label}
              width={120}
              height={120}
            />
          </UnstyledButton>
        ),
      )}
    </div>
  );

  return (
    <header
      className={`navbar ${isShrunk ? 'shrunk' : ''} ${isVisible ? 'visible' : ''}`}
    >
      <Container size='xl' px='0.75rem' w='100%'>
        <Group justify='space-between' wrap='nowrap' gap={0}>
          <Link href='/' className='navbar-brand'>
            <strong>Irsyad&nbsp;Abdul</strong>
          </Link>
          <Box visibleFrom='md' className='navbar-desktop'>
            {menuLinks}
          </Box>
          <Box visibleFrom='md'>{iconMenu}</Box>
          <Burger
            hiddenFrom='md'
            opened={show}
            onClick={() => setShow((value) => !value)}
            aria-label={show ? 'close menu' : 'open menu'}
            size='sm'
          />
        </Group>
      </Container>
      <Drawer
        opened={show}
        onClose={close}
        position='right'
        size={400}
        hiddenFrom='md'
        // above the fixed navbar (z-index 1020)
        zIndex={1100}
        classNames={{
          content: 'navbar-drawer',
          header: 'navbar-drawer-header',
          close: 'navbar-drawer-close',
          body: 'navbar-drawer-body',
        }}
        closeButtonProps={{ 'aria-label': 'close menu' }}
      >
        {menuLinks}
        {iconMenu}
      </Drawer>
    </header>
  );
};
