import React from 'react';
import { Box, Card, CardContent, CardMedia, Typography, Grid, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import One from '../../Assests/Footer/one.png';
import Two from '../../Assests/Footer/two.png';
import Three from '../../Assests/Footer/two.png';
import BackgroundImage from '../../Assests/Home/Body09/Background.png';

const articles = [
  {
    id: 1,
    title: "New Restaurant Town Our Ple Award Contract",
    description: "Drive your business and manage risks with a global industry leader.",
    date: "Aug 1, 2023",
    image: One
  },
  {
    id: 2,
    title: "Greek Yogurt Breakfast Bowls Ple Award Contract",
    description: "Drive your business and manage risks with a global industry leader.",
    date: "Jun 14, 2023",
    image: Two
  },
  {
    id: 3,
    title: "Make Authentic Italian Margherita Pizza at Home",
    description: "Drive your business and manage risks with a global industry leader.",
    date: "Sep 5, 2023",
    image: Three
  },
];

const Body09 = () => {
  return (
    <Box
      sx={{
        flexGrow: 1,
        padding: 3,
        backgroundImage: `url(${BackgroundImage})`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center', // Center items horizontally
        textAlign: 'center', // Center text
      }}
    >
      <Typography variant="h6" sx={{ color: 'red', fontWeight: 'bold', mb: 2, fontFamily: 'cursive' }}>
        News & Blog
      </Typography>
      <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 4 }}>
        Latest News and Blogs
      </Typography>
      <Grid container spacing={4} justifyContent="center"> {/* Center the grid items */}
        {articles.map((article) => (
          <Grid item xs={12} sm={6} md={4} key={article.id}>
            <Card
              sx={{
                maxWidth: 345,
                transition: '0.3s', // Smooth transition effect
                '&:hover': {
                  boxShadow: '0px 10px 20px rgba(172, 148, 108, 0.91)',
                },
              }}
            >
              <CardMedia
                component="img"
                height="280vh"
                image={article.image}
                alt={article.title}
              />
              <CardContent sx={{ bgcolor: 'rgba(254, 245, 238, 0.9)', padding: 1, borderRadius: 1 }}>
                <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
                  {article.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {article.description}
                </Typography>
                <Box sx={{ borderBottom: '1px solid gray', margin: '10px 0' }} /> {/* Line under text */}

                {/* Flex container for date and button */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="caption" display="block">
                    {article.date} - Comments
                  </Typography>
                  <Button
                    component={Link}
                    to={`/blog/${article.id}`}
                    size="small"
                    color="primary"
                    sx={{
                      color: 'red',
                      fontWeight: 'bold',
                      textAlign: 'center',
                    }}
                  >
                    Read More
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Body09;
