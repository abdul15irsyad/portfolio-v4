'use client';
import { Box, Container, Grid, Group, Skeleton } from '@mantine/core';
import { IconNews, IconShare } from '@tabler/icons-react';
export default function BlogDetailLoading() {
  return (
    <div className='blog-detail section doodle-background loading'>
      <Container size='xl' px='0.75rem'>
        <Grid columnGap='1.5rem' rowGap={0} mb='3rem'>
          <Grid.Col span={{ base: 12, md: 9, lg: 8 }}>
            <Skeleton height={32} radius='md' mb='xs' />
            <Skeleton height={32} width='58%' radius='md' mb='md' />
            <Group gap='1.5rem' mb='md'>
              {[...Array(2)].map((_, index) => (
                <Group key={index} gap='xs'>
                  <Skeleton height={24} circle />
                  <Skeleton height={24} width={200} />
                </Group>
              ))}
            </Group>
            <Skeleton
              className='blog-detail-feature-image'
              height={498}
              radius='lg'
              mb='2rem'
            />
            {[...Array(3)].map((_, paragraph) => (
              <Box key={paragraph} mb='2rem'>
                {[...Array(5)].map((_, line, lines) => (
                  <Skeleton
                    key={line}
                    height={18}
                    width={line === lines.length - 1 ? '75%' : '100%'}
                    mb={5}
                  />
                ))}
              </Box>
            ))}
          </Grid.Col>
          <Grid.Col
            span={{ base: 12, md: 3 }}
            offset={{ lg: 1 }}
            className='blog-sidebar'
          >
            <div className='blog-detail-share box-container'>
              <h5 className='box-container-title'>
                <IconShare />
                <span>Share</span>
              </h5>
              <Group gap='0.4rem'>
                {[...Array(6)].map((_, index) => (
                  <Skeleton key={index} height={36} width={36} radius='md' />
                ))}
              </Group>
            </div>
            <div className='blog-detail-latest box-container'>
              <h5 className='box-container-title'>
                <IconNews />
                <span>Latest Blog</span>
              </h5>
              {[...Array(2)].map((_, index) => (
                <Box key={index} mb='md'>
                  <Skeleton height={120} radius='md' mb='xs' />
                  <Skeleton height={20} width='90%' mb={6} />
                  <Skeleton height={16} width='50%' />
                </Box>
              ))}
            </div>
          </Grid.Col>
        </Grid>
      </Container>
    </div>
  );
}
