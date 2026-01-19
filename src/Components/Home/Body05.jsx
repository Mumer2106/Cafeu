import React from 'react';
import { Box, Typography, Button, Grid } from '@mui/material';
import { styled } from '@mui/system';
import GooglePlayIcon from '@mui/icons-material/Android'; // Material UI Icon for Google Play
import AppleIcon from '@mui/icons-material/Apple'; // Material UI Icon for Apple App Store
import MobileImage1 from '../../Assests/Home/Body05/Mobile01.png';
import MobileImage2 from '../../Assests/Home/Body05/mobile02.png';
import BackgroundImage from '../../Assests/Home/Body05/Background.png'; // Corrected import for the background image

// Styled button for Google Play and App Store
const StyledButton = styled(Button)({
  backgroundColor: '#000', // Black background
  color: '#fff', // White text
  fontWeight: 'bold',
  padding: '10px 20px',
  margin: '0 5px', // Margin between buttons
  textTransform: 'uppercase',
  '&:hover': {
    backgroundColor: '#444', // Darker on hover
  },
});

// Container for mobile images to align them side by side
const MobileImageContainer = styled(Box)({
  display: 'flex',
  justifyContent: 'space-around', // Space around images
  alignItems: 'center', // Center align items
  position: 'relative',
  width: '100%',
  maxHeight: '400px', // Set max height for the container
});

// Animation for the first mobile image (moves up)
const MobileImage1Styled = styled('img')({
  width: '40%', // Set width to fit both images in a row
  maxHeight: '100%', // Set a maximum height
  animation: 'updown1 3s ease-in-out infinite', // Infinite up-and-down animation
  '@keyframes updown1': {
    '0%': { transform: 'translateY(0)' },
    '50%': { transform: 'translateY(-20px)' }, // Move up
    '100%': { transform: 'translateY(0)' },
  },
});

// Animation for the second mobile image (moves down)
const MobileImage2Styled = styled('img')({
  width: '40%', // Set width to fit both images in a row
  maxHeight: '100%', // Set a maximum height
  animation: 'updown2 3s ease-in-out infinite', // Infinite up-and-down animation
  '@keyframes updown2': {
    '0%': { transform: 'translateY(0)' },
    '50%': { transform: 'translateY(20px)' }, // Move down
    '100%': { transform: 'translateY(0)' },
  },
});

const FoodOrderSection = () => {
  return (
    <Box
      sx={{
        backgroundColor: '#F8E3D5', // Background color
        padding: { xs: 4, md: 8 }, // Responsive padding
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundImage: `url(${BackgroundImage})`, // Set the background image
        backgroundSize: 'cover', // Cover the entire area
        backgroundPosition: 'center', // Center the background
      }}
    >
      <Grid container spacing={4}>
        <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold', textAlign: { xs: 'center', md: 'left' }, fontSize: { xs: '2rem', sm: '2.5rem', md: '3.5rem' } }}>
            Simple Way to <span style={{ color: 'red' }}>Order</span> <br /> Your Food Faster
          </Typography>
          <Typography variant="body1" sx={{ margin: '20px 0', textAlign: { xs: 'center', md: 'left' } }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed eiusmod tempor incididunt ut labore et dolore magna aliqua. Q ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: { xs: 'center', md: 'flex-start' }, gap: 2, flexWrap: 'wrap', margin: '20px 0' }}>
            <StyledButton variant="contained" startIcon={<GooglePlayIcon />}>
              Get it on <br /> Google Play
            </StyledButton>
            <StyledButton variant="contained" startIcon={<AppleIcon />}>
              Download on the <br /> App Store
            </StyledButton>
          </Box>
        </Grid>
        <Grid item xs={12} md={6} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <MobileImageContainer>
            <MobileImage1Styled
              src={MobileImage1}
              alt="Mobile Image 1"
              style={{
                position: 'relative',
                height: 'auto',
                maxWidth: '45%',
                maxHeight: '400px',
              }}
            />
            <MobileImage2Styled
              src={MobileImage2}
              alt="Mobile Image 2"
              style={{
                position: 'relative',
                height: 'auto',
                maxWidth: '45%',
                maxHeight: '400px',
                marginLeft: '10px',
              }}
            />
          </MobileImageContainer>
        </Grid>
      </Grid>
    </Box>
  );
};

export default FoodOrderSection;
