import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import Carousel from 'react-material-ui-carousel';
import { Link } from 'react-router-dom';
import { PlayCircle } from '@mui/icons-material';
import Image01 from '../../Assests/Home/Body01/Russian.png'; // Ensure path is correct
import Image02 from '../../Assests/Home/Body01/Salad.png';
import Image03 from '../../Assests/Home/Body01/Stake.png';
import BackgroundImage from '../../Assests/Home/Body01/Background.jpg'; // Replace with your background image path

const slides = [
  {
    title: "BBQ Chicken Salad with Creamy Avocado",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    imageUrl: Image01,
    button1: "Order Now",
    button2: "Watch Video"
  },
  {
    title: "Grilled Beef Steak with Special Sauce",
    description: "Experience the taste of our freshly grilled beef steak with a special tangy sauce.",
    imageUrl: Image02,
    button1: "Order Now",
    button2: "Watch Video"
  },
  {
    title: "Vegan Delight with Quinoa & Avocado",
    description: "Try our healthy and delicious vegan dish with a blend of quinoa and avocado.",
    imageUrl: Image03,
    button1: "Order Now",
    button2: "Watch Video"
  },
];

const Body01 = () => {
  return (
    <Box
      sx={{
        width: '100%',
        overflow: 'hidden',
        pt: 8,
        backgroundImage: `url(${BackgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: { xs: 2, md: 4, lg: 8 },
      }}
    >
      <Carousel
        autoPlay={true}
        interval={5000}
        animation="fade"
        indicators={false}
        stopAutoPlayOnHover={false}
        swipe={true}
      >
        {slides.map((slide, index) => (
          <Box
            key={index}
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: { xs: 2, md: 4 },
              textAlign: { xs: 'center', md: 'left' }
            }}
          >
            <Box sx={{ flex: 1, px: { md: 4 } }}>
              <Typography
                variant="h6"
                sx={{
                  marginBottom: 1,
                  fontWeight: 'bold',
                  fontFamily: 'cursive',
                  color: 'red'
                }}
              >
                Best in Cafeu
              </Typography>
              <Typography
                variant="h4"
                sx={{
                  marginBottom: 2,
                  fontWeight: 'bold',
                  fontSize: { xs: '1.8rem', sm: '2.5rem', md: '3.5rem' },
                  lineHeight: 1.2
                }}
              >
                {slide.title}
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  marginBottom: 4,
                  fontSize: { xs: '1rem', md: '1.2rem' },
                  color: 'text.secondary'
                }}
              >
                {slide.description}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, justifyContent: { xs: 'center', md: 'flex-start' } }}>
                <Button
                  component={Link}
                  to="/menu"
                  variant="contained"
                  sx={{
                    backgroundColor: 'red',
                    fontWeight: 'bold',
                    color: 'white',
                    px: 4,
                    py: 1.5,
                    '&:hover': { backgroundColor: 'darkred' }
                  }}
                >
                  {slide.button1}
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<PlayCircle />}
                  sx={{
                    borderColor: 'red',
                    fontWeight: 'bold',
                    color: 'red',
                    px: 4,
                    py: 1.5,
                    '&:hover': {
                      backgroundColor: 'red',
                      color: 'white',
                    }
                  }}
                >
                  {slide.button2}
                </Button>
              </Box>
            </Box>
            <Box
              sx={{
                flex: 1,
                display: 'flex',
                justifyContent: 'center',
                marginTop: { xs: 4, md: 0 }
              }}
            >
              <img
                src={slide.imageUrl}
                alt={slide.title}
                style={{
                  width: '100%',
                  maxWidth: '550px',
                  height: 'auto',
                  maxHeight: '40vh',
                  objectFit: 'contain'
                }}
              />
            </Box>
          </Box>
        ))}
      </Carousel>
    </Box>
  );
};

export default Body01;