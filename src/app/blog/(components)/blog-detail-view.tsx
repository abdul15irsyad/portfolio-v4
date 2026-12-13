import { Box, Container, Grid, GridCol } from '@mantine/core';

import { BackButton } from '@/app/(components)/back-button/back-button';
import Donate from '@/app/(components)/donate/donate';
import { Blog as BlogType } from '@/types/blog.type';

import { BlogDetail } from './blog-detail';
import { BlogDetailSidebar } from './blog-detail-sidebar';
export const BlogDetailView = ({
  blog,
  latestBlogs,
}: {
  blog: BlogType;
  latestBlogs: any[];
}) => {
  return (
    <div className='blog-detail section doodle-background'>
      <Container size='xl' px='0.75rem'>
        <Grid columnGap='1.5rem' rowGap={0} mb='3rem'>
          <GridCol span={{ base: 12, md: 9, lg: 8 }}>
            <BlogDetail blog={blog} />
          </GridCol>
          <GridCol
            span={{ base: 12, md: 3 }}
            offset={{ lg: 1 }}
            className='blog-sidebar'
          >
            <BlogDetailSidebar blog={blog} latestBlogs={latestBlogs} />
            <Donate />
          </GridCol>
        </Grid>
        <Box>
          <BackButton />
        </Box>
      </Container>
    </div>
  );
};
