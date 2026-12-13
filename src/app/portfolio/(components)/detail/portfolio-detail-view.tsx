import { Container } from '@mantine/core';

import { BackButton } from '@/app/(components)/back-button/back-button';
import { Portfolio } from '@/types/portfolio.type';

import Portfolio2Detail from './portfolio-2-detail';
export const PortfolioDetailView = ({
  portfolio,
}: {
  portfolio: Portfolio;
}) => {
  return (
    <div className='portfolio-detail section doodle-background'>
      <Container size='xl' px='0.75rem'>
        <Portfolio2Detail portfolio={portfolio} />
        <BackButton />
      </Container>
    </div>
  );
};
