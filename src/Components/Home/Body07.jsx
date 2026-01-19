import React from 'react';
import { Card, CardMedia, CardContent, Typography, Grid, Box } from '@mui/material';
import { styled, keyframes } from '@mui/system';
import Female from '../../Assests/Home/Body 07/Female.png';
import Male01 from '../../Assests/Home/Body 07/Male01.png';
import Male02 from '../../Assests/Home/Body 07/Male02.png';
import BackgroundImage01 from '../../Assests/Home/Body01/Background.jpg';

// Define a keyframes animation for fade-in effect
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// Custom styling for hover effect and animation
const Body07 = styled(Card)(({ theme }) => ({
  animation: `${fadeIn} 0.8s ease-in-out`,
  transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
  '&:hover': {
    transform: 'scale(1.05)',
    boxShadow: '0px 10px 20px rgba(172, 148, 108, 0.91)',
  },
}));

const teamMembers = [
  {
    name: 'Jane Doe',
    image: Female,
    role: 'Chef',
  },
  {
    name: 'John Smith',
    image: Male01,
    role: 'Sous Chef',
  },
  {
    name: 'Robert Brown',
    image: Male02,
    role: 'Barista',
  },
];

const TeamSection = () => {
  return (
    <Box sx={{ textAlign: 'center', padding: '40px 0' }}>
      {/* Section Title */}
      <Typography variant="h6" gutterBottom sx={{ fontFamily: 'cursive', fontWeight: 'bold', color: 'red' }}>
        Our Team
      </Typography>
      <Typography variant="h4" gutterBottom>
        Meet Our Team
      </Typography>

      {/* Team Grid */}
      <Grid container spacing={4} justifyContent="center">
        {teamMembers.map((member, index) => (
          <Grid item xs={12} sm={6} md={3} key={index} display="flex" justifyContent="center">
            <Body07 sx={{ maxWidth: 300 }}>
              {/* Image */}
              <CardMedia
                component="img"
                height="300"
                image={member.image}
                alt={member.name}
                sx={{ objectFit: 'cover' }} // Ensures the image fits well
              />

              {/* Team Member Details */}
              <CardContent
                sx={{
                  backgroundColor: 'rgb(254,245,238)',
                  backgroundImage: `url(${BackgroundImage01})`,
                }}
              >
                <Typography fontWeight="bold" variant="h6">
                  {member.name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {member.role}
                </Typography>
              </CardContent>
            </Body07>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default TeamSection;
