import { Container, Grid, GridCol } from '@mantine/core';
import Image from 'next/image';
export const NotFoundView = () => {
  return (
    <div className='not-found section'>
      <Container size='xl' px='0.75rem'>
        <Grid justify='center' align='center' columnGap='1.5rem' rowGap={0}>
          <GridCol span={{ base: 12, sm: 6 }}>
            <div className='not-found-image'>
              <Image
                src='/empty.png'
                alt='not found'
                width={655}
                height={414}
              />
            </div>
          </GridCol>
          <GridCol span={{ base: 12, sm: 6 }} className='not-found-text'>
            <h2 className='not-found-title'>Page Not Found</h2>
            <p>the page that you are looking for is not found</p>
          </GridCol>
        </Grid>
      </Container>
    </div>
  );
};
