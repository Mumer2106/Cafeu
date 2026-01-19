import React, { useState } from 'react';
import { Card, CardContent, Typography, Grid, Avatar, Box, Container } from '@mui/material';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import One from '../../Assests/Home/Body08/One.png';
import Two from '../../Assests/Home/Body08/Two.png';
import Three from '../../Assests/Home/Body08/Three.png';
import Background from '../../Assests/Home/Body01/Background.jpg';

const testimonials = [
  {
    title: 'James Smith list Specifications 2023',
    description: 'Organizations throughout the World to manage their IT with our unique approach to technology management and consultancy solutions. Provide users with private view and access permissions.',
    customerName: 'Reson Roy',
    customerRole: 'Regular Customer',
    image: One
  },
  {
    title: 'Anna Doe likes our services',
    description: 'We provide cutting-edge solutions for all IT management needs, allowing companies to achieve great results.',
    customerName: 'Anna Doe',
    customerRole: 'Happy Customer',
    image: Two
  },
  {
    title: 'Michael Johnson loves our consultancy',
    description: 'Our consultancy services are tailored to fit the unique needs of every business.',
    customerName: 'Michael Johnson',
    customerRole: 'Satisfied Client',
    image: Three
  }
];

export default function TestimonialCard() {
  const [currentIndex, setCurrentIndex] = useState(0); // State to track current slide

  const handleDotClick = (index) => {
    setCurrentIndex(index); // Update current index on dot click
  };

  return (
    <Container
      maxWidth="lg"
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        py: { xs: 8, md: 10 },
        padding: 2,
      }}
    >
      <Card
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' }, // Responsive direction
          borderRadius: 2,
          boxShadow: 3,
          width: '100%', // Take full width
          maxWidth: 900,
          backgroundColor: 'rgba(254,245,238, 0.9)',
          backgroundImage: `url(${Background})`,
          position: 'relative',
          borderLeft: '3px solid red',
        }}
      >
        <Grid container spacing={2}>
          {/* Left Text Section */}
          <Grid item xs={12} md={6}>
            <CardContent
              sx={{
                p: 4,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '300px',
                position: 'relative', // Ensure positioning for quote icons
              }}
            >
              {/* Icons Row */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  mb: 2,
                  position: 'absolute',
                  top: 10,
                  left: -20,
                }}
              >
                {/* Opening Quote Icon */}
                <Avatar
                  sx={{
                    bgcolor: 'transparent',
                    color: 'transparent',
                    marginRight: 1,
                  }}
                >
                  <FormatQuoteIcon fontSize="large" />
                </Avatar>

                {/* Closing Quote Icon */}
                <Avatar
                  sx={{
                    bgcolor: 'transparent',
                    color: 'red',
                    transform: 'rotate(180deg)',
                  }}
                >
                  <FormatQuoteIcon fontSize="large" />
                </Avatar>
              </Box>

              {/* Main Title */}
              <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', mb: 1, mt: 15 }}>
                {testimonials[currentIndex].title}
              </Typography>

              {/* Description */}
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                {testimonials[currentIndex].description}
              </Typography>

              {/* Customer Name */}
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                {testimonials[currentIndex].customerName}
                <Typography variant="body2" component="span" color="text.secondary" sx={{ ml: 1 }}>
                  - {testimonials[currentIndex].customerRole}
                </Typography>
              </Typography>

              {/* Dots for Slide Navigation */}
              <Box sx={{ mt: 2, textAlign: 'center' }}>
                {testimonials.map((_, index) => (
                  <span
                    key={index}
                    onClick={() => handleDotClick(index)}
                    style={{
                      color: currentIndex === index ? 'red' : 'gray',
                      fontSize: '1.5rem',
                      marginRight: '8px',
                      cursor: 'pointer',
                    }}
                  >
                    •
                  </span>
                ))}
              </Box>
            </CardContent>
          </Grid>

          {/* Right Image Section */}
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src={testimonials[currentIndex].image}
              alt="Customer"
              sx={{
                width: '100%',
                height: { xs: '300px', md: '500px' }, // Responsive height
                objectFit: 'cover',
                borderRadius: '4px',
                boxShadow: 3,
                marginLeft: { md: 2 },
              }}
            />
          </Grid>
        </Grid>
      </Card>
    </Container>
  );
}
