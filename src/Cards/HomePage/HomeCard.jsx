import React from 'react';
import { Grid, Card, CardContent, Typography, Box, Link } from '@mui/material';
import BackgroundImage from '../../Assests/Home/Body01/Background.jpg'; // Ensure the path is correct

const features = [
  {
    title: '100% Swiss Quality',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
    icon: '🏅',
    link: '/swiss-quality',
  },
  {
    title: 'Organic Production',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
    icon: '🌱',
    link: '/organic-production',
  },
  {
    title: 'Food Law Certified',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
    icon: '📜',
    link: '/food-law-certified',
  },
  {
    title: 'Food Production',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
    icon: '🥕',
    link: '/food-production',
  },
];

const HomeCards = () => {
  return (
    <Box sx={{ flexGrow: 1, padding: { xs: '10px', sm: '20px' } }}>
      <Grid container spacing={2}> {/* Reduced spacing for smaller screens */}
        {features.map((feature, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card 
              sx={{
                backgroundColor: 'rgb(254,245,238)',
                textAlign: 'center',
                padding: '20px',
                boxShadow: '0px 10px 10px rgba(255, 0, 0, 0.1)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-10px)', 
                  boxShadow: '0px 10px 20px rgba(172, 148, 108, 0.91)',
                  backgroundImage: `url(${BackgroundImage})`, // Correctly reference the imported image
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundColor: 'white', // Optional: makes background color transparent
                },
              }}
            >
              <CardContent>
                <Box sx={{ fontSize: { xs: '30px', md: '40px' } }}>{feature.icon}</Box>
                <Link 
                  href={feature.link} 
                  underline="none" 
                  color="inherit"
                  sx={{
                    '&:hover': { color: 'red' }, 
                  }}
                >
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      fontWeight: 'bold', 
                      marginTop: '10px',
                      fontSize: { xs: '1rem', md: '1.2rem' },
                    }}
                  >
                    {feature.title}
                  </Typography>
                </Link>
                <Typography 
                  variant="body2" 
                  color="textSecondary" 
                  sx={{ 
                    marginTop: '10px',
                    fontSize: { xs: '0.85rem', md: '1rem' },
                  }}
                >
                  {feature.description}
                </Typography>
                <Link 
                  href={feature.link} 
                  underline="none" 
                  color="black" 
                  sx={{
                    marginTop: '20px',
                    display: 'block',
                    fontWeight: 'bold',
                    '&:hover': { color: 'red' }, 
                    fontSize: { xs: '0.9rem', md: '1rem' },
                  }}
                >
                  Discover More
                </Link>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default HomeCards;
