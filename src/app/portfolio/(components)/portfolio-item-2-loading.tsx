import { Box, Group, Skeleton } from '@mantine/core';

import { randomInt } from '@/utils/number.util';
export const PortfolioItem2Loading = ({ count = 6 }: { count: number }) => {
  return [...Array(count)].map((_, index) => (
    <Box key={index}>
      <Skeleton radius='lg' mb='xs' style={{ aspectRatio: '1080 / 607' }} />
      <Box py='0.4rem'>
        <Group justify='space-between' align='center' mb='xs'>
          <Group gap='xs'>
            {[3, 5].map((width, index) => (
              <Skeleton key={index} height={22} width={`${width}rem`} />
            ))}
          </Group>
          <Group gap='xs'>
            {[...Array(randomInt(3, 5))].map((_, index) => (
              <Skeleton key={index} height={27} width={27} radius='md' />
            ))}
          </Group>
        </Group>
        <Skeleton height={27} width='80%' radius='md' />
      </Box>
    </Box>
  ));
};
