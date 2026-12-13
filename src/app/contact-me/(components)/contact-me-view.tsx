'use client';
import './contact-me.css';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  Alert,
  Button,
  Card,
  Container,
  Grid,
  Group,
  Text,
  Textarea,
  TextInput,
  Title,
} from '@mantine/core';
import { IconAlertCircle, IconSend } from '@tabler/icons-react';
import { useMutation } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';
import Image from 'next/image';
import nProgress from 'nprogress';
import { useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';

import { Reveal } from '@/app/(components)/motion/reveal';
import { SectionTitle } from '@/app/(components)/section-title/section-title.component';
import { ApiResponse, ApiResponseError } from '@/types/api-response.type';
import { ContactMe } from '@/types/contact-me.type';
import { capitalize, capitalizeEachWord } from '@/utils/change-case';

import { SuccessNotification } from './success-notification';

const fieldProps = {
  size: 'md',
  labelProps: { fz: 'sm', fw: 700, mb: '0.5rem' },
  classNames: { input: 'contact-input' },
} as const;
export const ContactMeView = () => {
  const { t } = useTranslation();
  const [alert, setAlert] = useState<{
    type?: 'success' | 'danger';
    active: boolean;
    message?: string | (() => string);
  }>({ active: false });

  const createContactMeSchema = z.object({
    name: z
      .string()
      .min(1, t('validation.required'))
      .min(3, t('validation.min', { min: 3 }))
      .max(255, t('validation.max', { max: 255 }))
      .trim(),
    address: z
      .string()
      .max(255, t('validation.max', { max: 255 }))
      .trim(),
    message: z
      .string()
      .min(1, t('validation.required'))
      .max(255, t('validation.max', { max: 255 }))
      .trim(),
  });

  const methods = useForm({
    resolver: zodResolver(createContactMeSchema),
    defaultValues: {
      name: '',
      isAnonymous: false,
      address: '',
      message: '',
    },
    mode: 'all',
  });
  const {
    setError,
    handleSubmit,
    register,
    reset,
    formState: { isSubmitting, errors },
  } = methods;

  const {
    mutateAsync: mutateCreateContactMe,
    error: mutateCreateContactMeError,
  } = useMutation<
    ApiResponse<ContactMe>,
    ApiResponseError,
    Pick<ContactMe, 'name' | 'address' | 'message'>
  >({
    mutationKey: ['createContactMe'],
    mutationFn: async (data) => {
      try {
        const response = await axios.post('/api/contact-mes', data, {
          headers: {
            'Content-Type': 'application/json',
          },
        });
        return response.data;
      } catch (error) {
        if (error instanceof AxiosError) {
          throw {
            status: error?.response?.status,
            headers: error?.response?.headers,
            body: error.response?.data,
          };
        }
        throw error;
      }
    },
  });

  const onSubmit = handleSubmit(async (data) => {
    nProgress.start();
    const response = await mutateCreateContactMe(data);
    nProgress.done();
    setAlert({
      type: 'success',
      active: true,
      message: () =>
        t('submitted-alert-message', { name: response?.data?.name }),
    });
    reset();
  });

  useEffect(() => {
    const error = mutateCreateContactMeError;
    if (!error) return;

    if (error?.body?.code === 'VALIDATION_ERROR') {
      error.body.errors?.forEach((error) => {
        setError(error.field as 'name' | 'address' | 'message', {
          type: 'required',
          message:
            error.code === 'REQUIRED'
              ? t('validation.required')
              : error.code === 'MAX'
                ? t('validation.max', { max: 255 })
                : error.message,
        });
      });
    } else if (error.status === 429) {
      setAlert({
        type: 'danger',
        active: true,
        message: t('too-many-request-message', {
          seconds: error.headers.get('X-RateLimit-Reset') ?? 'some',
        }),
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setAlert({
        type: 'danger',
        active: true,
        message: error.body.message,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    nProgress.done();
  }, [mutateCreateContactMeError, setError, t]);

  return (
    <div className='contact-me section doodle-background'>
      <Container size='xl' px='0.75rem'>
        <SectionTitle title={capitalizeEachWord(t('contact'))} />
        <Grid justify='center' align='center' columnGap='1.5rem' rowGap={0}>
          <Grid.Col span={6} visibleFrom='md'>
            <Reveal className='contact-form-image'>
              <Image src={'/ask.png'} alt='ask' width={320} height={320} />
            </Reveal>
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 9, md: 6 }}>
            <Reveal delay={0.1}>
              <Card withBorder className='contact-form-wrapper'>
                <Title
                  order={2}
                  fz={{ base: '1.3rem', lg: '1.5rem' }}
                  fw={700}
                  c='brand'
                  mb='0.5rem'
                >
                  {capitalize(t('say-anything-to-me'))}
                </Title>
                <Text c='dimmed' mb='1rem'>
                  {t('say-anything-to-me-desc')}
                </Text>
                {alert.active &&
                  (alert.type === 'success' ? (
                    <SuccessNotification
                      message={
                        typeof alert.message === 'string'
                          ? alert?.message
                          : alert?.message?.()
                      }
                      onClose={() => setAlert({ active: false })}
                    />
                  ) : (
                    <Alert
                      color='yellow'
                      icon={<IconAlertCircle />}
                      withCloseButton
                      onClose={() => setAlert({ active: false })}
                      mb='md'
                    >
                      {typeof alert.message === 'string'
                        ? alert?.message
                        : alert?.message?.()}
                    </Alert>
                  ))}
                {!(alert.active && alert.type === 'success') && (
                  <FormProvider {...methods}>
                    <form
                      onSubmit={!isSubmitting ? onSubmit : undefined}
                      noValidate
                    >
                      <TextInput
                        {...register('name')}
                        {...fieldProps}
                        id='formName'
                        label={capitalize(t('name'))}
                        placeholder={t('name-placeholder')}
                        error={errors.name?.message}
                        mb='md'
                      />
                      <TextInput
                        {...register('address')}
                        {...fieldProps}
                        id='formAddress'
                        label={`${capitalize(t('address'))} (${t('optional')})`}
                        placeholder={t('address-placeholder')}
                        error={errors.address?.message}
                        mb='md'
                      />
                      <Textarea
                        {...register('message')}
                        {...fieldProps}
                        id='formMessage'
                        rows={6}
                        label={capitalize(t('message'))}
                        placeholder={t('message-placeholder')}
                        error={errors.message?.message}
                        mb='lg'
                      />
                      <Group justify='flex-end'>
                        <Button
                          type='submit'
                          loading={isSubmitting}
                          leftSection={<IconSend size='1em' />}
                        >
                          {capitalize(t('submit'))}
                        </Button>
                      </Group>
                    </form>
                  </FormProvider>
                )}
              </Card>
            </Reveal>
          </Grid.Col>
        </Grid>
      </Container>
    </div>
  );
};
