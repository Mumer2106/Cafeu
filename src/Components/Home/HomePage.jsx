import React from 'react';
import { Box } from '@mui/material';
import Body01 from '../Home/Body01';
import HomeCards from '../../Cards/HomePage/HomeCard';
import Body02 from '../Home/Body02';
import Body03 from '../Home/Body03';
import Body04 from '../Home/Body04';
import Body05 from '../Home/Body05';
import Body06 from '../Home/body06';
import Body07 from '../Home/Body07';
import Body08 from '../Home/Body08';
import Body09 from '../Home/Body09';

const HomePage01 = () => {
  return (
    <Box sx={{ overflowX: 'hidden' }}>
      <Body01 />
      <Box sx={{ py: 4 }}>
        <HomeCards />
      </Box>
      <Body02 />
      <Body03 />
      <Body04 />
      <Box sx={{ py: 4 }}>
        <Body05 />
      </Box>
      <Body06 />
      <Body07 />
      <Body08 />
      <Body09 />
    </Box>
  );
};

export default HomePage01;
