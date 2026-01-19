import React from 'react';
import { Box, Grid, Typography, IconButton, Paper, Container } from '@mui/material';
import { PlayArrow, AccessTime, PhoneInTalk } from '@mui/icons-material';
import BackgroundImage from '../../Assests/Home/Body06/One.png';
import BackgroundImage01 from '../../Assests/Home/Body01/Background.jpg';

const Body06 = () => {
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        minHeight: { xs: 'auto', md: '600px' },
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${BackgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed', // Simple parallax effect
        display: 'flex',
        alignItems: 'center',
        py: { xs: 8, md: 10 },
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          {/* Left Content */}
          <Grid item xs={12} md={7}>
            <Box sx={{ color: 'white' }}>
              <IconButton
                sx={{
                  bgcolor: 'error.main',
                  color: 'white',
                  width: 70,
                  height: 70,
                  mb: 3,
                  boxShadow: '0 0 20px rgba(255,0,0,0.5)',
                  '&:hover': {
                    bgcolor: 'error.dark',
                    transform: 'scale(1.1)',
                    transition: '0.3s'
                  }
                }}
              >
                <PlayArrow sx={{ fontSize: 40 }} />
              </IconButton>

              <Typography
                variant="h2"
                fontWeight="800"
                sx={{
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  lineHeight: 1.1,
                  mb: 3,
                  textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
                }}
              >
                We Have Excellent <br />
                <span style={{ color: '#ff4d4d' }}>Quality</span> Japanese Food
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  maxWidth: '550px',
                  fontSize: '1.1rem',
                  opacity: 0.9,
                  lineHeight: 1.6,
                  mb: 4
                }}
              >
                Experience the authentic taste of Japan with our master chefs. We source the finest ingredients daily to bring you a culinary journey like no other.
              </Typography>
            </Box>
          </Grid>

          {/* Right Content - Opening Times Box */}
          <Grid item xs={12} md={5}>
            <Paper
              elevation={24}
              sx={{
                p: { xs: 4, md: 5 },
                borderRadius: '24px',
                backgroundImage: `url(${BackgroundImage01})`,
                backgroundColor: 'rgba(255, 255, 255, 0.95)', // Semi-transparent
                backgroundSize: 'cover',
                position: 'relative',
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.3)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '8px',
                  backgroundColor: 'error.main',
                }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
                <AccessTime sx={{ color: 'error.main', mr: 1 }} />
                <Typography
                  variant="h6"
                  color="error"
                  sx={{
                    fontFamily: 'cursive',
                    fontWeight: 'bold',
                    letterSpacing: 1
                  }}
                >
                  Opening Times
                </Typography>
              </Box>

              <Typography variant="h4" fontWeight="800" align="center" mb={4} sx={{ color: '#333' }}>
                Check Availability
              </Typography>

              <Box sx={{ mb: 4 }}>
                {[
                  { day: 'Sunday to Tuesday', time: '09:00 - 06:00' },
                  { day: 'Friday to Sunday', time: '06:00 - 09:00' },
                  { day: 'Wednesday to Thursday', time: '09:00 - 07:00' },
                  { day: 'Monday to Friday', time: '06:00 - 09:00' },
                  { day: 'Saturday', time: '10:00 - 10:00' },
                ].map((slot, index) => (
                  <Box
                    key={index}
                    display="flex"
                    justifyContent="space-between"
                    mb={2.5}
                    sx={{
                      borderBottom: '1px dashed #ddd',
                      pb: 1,
                      '&:last-child': { borderBottom: 'none' }
                    }}
                  >
                    <Typography variant="body1" fontWeight="600" sx={{ color: '#555' }}>
                      {slot.day}
                    </Typography>
                    <Typography variant="body1" color="error" fontWeight="bold">
                      {slot.time}
                    </Typography>
                  </Box>
                ))}
              </Box>

              <Box
                sx={{
                  bgcolor: 'error.main',
                  borderRadius: '16px',
                  p: 2,
                  color: 'white',
                  textAlign: 'center',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 10px 20px rgba(211, 47, 47, 0.3)',
                  cursor: 'pointer',
                  transition: '0.3s',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: '0 15px 30px rgba(211, 47, 47, 0.4)',
                  }
                }}
              >
                <PhoneInTalk sx={{ mr: 2 }} />
                <Box>
                  <Typography variant="body2" sx={{ opacity: 0.9, lineHeight: 1 }}>Call Us Now</Typography>
                  <Typography variant="h6" fontWeight="bold">+92 320 9972456</Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Body06;