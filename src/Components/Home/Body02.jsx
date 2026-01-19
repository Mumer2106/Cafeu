import React from 'react';
import { Box, Typography, TextField, Button } from '@mui/material';
import BackgroundImage from '../../Assests/Home/Body02/Background.png';

const Body02 = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        backgroundImage: `url(${BackgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        padding: { xs: '40px 20px', md: '60px 40px' },
        color: 'white',
        textAlign: 'center',
        minHeight: { xs: '300px', md: '400px' },
        width: '100%',
        margin: '0 auto',
      }}
    >
      {/* Overlay to darken the background */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          zIndex: 0,
        }}
      />
      <Typography
        variant="h4"
        gutterBottom
        sx={{
          zIndex: 1,
          fontWeight: 'bold',
          fontSize: { xs: '1.5rem', md: '2rem' },
        }}
      >
        Stay Informed About Special Offers
      </Typography>
      <Typography
        variant="subtitle1"
        gutterBottom
        sx={{
          zIndex: 1,
          fontWeight: 'bold',
          fontSize: { xs: '1rem', md: '1.25rem' },
        }}
      >
        For Exclusive Deals, Coupons, News and More!
      </Typography>
      <Box
        component="form"
        sx={{
          display: 'flex',
          alignItems: 'center',
          marginTop: '20px',
          maxWidth: { xs: '90%', md: '600px' },
          zIndex: 1,
        }}
      >
        <TextField
          variant="outlined"
          placeholder="Enter Your Email"
          sx={{
            height: { xs: '5vh', md: '7vh' },
            flexGrow: 1,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'white',
            borderRadius: '4px 0 0 4px',
            '& .MuiOutlinedInput-root': {
              borderRadius: '4px 0 0 4px',
              '& fieldset': {
                border: 'none',
              },
            },

            width: { xs: '65%', sm: '75%', md: 'calc(100% - 120px)' },
            marginRight: '10px',
          }}
        />
        <Button
          type="submit"
          variant="contained"
          sx={{
            height: { xs: '5vh', md: '7vh' },
            backgroundColor: '#ff5722',
            color: 'white',
            borderRadius: '0 4px 4px 0',
            boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)',
            '&:hover': {
              backgroundColor: '#e64a19',
              boxShadow: '0px 6px 12px rgba(0, 0, 0, 0.3)',
            },

            width: { xs: '30%', sm: '25%', md: '140px' },
          }}
        >
          Subscribe
        </Button>
      </Box>
    </Box>
  );
};

export default Body02;
