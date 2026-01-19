import React, { useState } from 'react';
import { Box, Typography, Grid, Card, CardContent, CardMedia, IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import LocalPizzaIcon from '@mui/icons-material/LocalPizza';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import BakeryDiningIcon from '@mui/icons-material/BakeryDining';
import LocalBarIcon from '@mui/icons-material/LocalBar';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import AddIcon from '@mui/icons-material/Add';
import Pizza from '../../Assests/Home/Body04/Pizza/Pizza.png';
import Burger from '../../Assests/Home/Body04/Burger/Burger.png';
import Bakery from '../../Assests/Home/Body04/Bakery/Bakery.png';
import Drinks from '../../Assests/Home/Body04/Drinks/Drinks.png';
import BackgroundImage from '../../Assests/Home/Body04/Background.jpg';
import BackgroundImage01 from '../../Assests/Home/Body01/Background.jpg'

// Dummy image paths for the items in the menu
const menuItems = {
  all: [
    { name: 'Margherita Pizza', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Pizza },
    { name: 'Pepperoni Pizza', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Pizza },
    { name: 'Veggie Pizza', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Pizza },
    { name: 'Beef Burger', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Burger },
    { name: 'Chicken Burger', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Burger },
    { name: 'Cheese Burger', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Burger },
    { name: 'Croissant', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Bakery },
    { name: 'Croissant', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Bakery },
    { name: 'Chocolate Brownie', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Bakery },
    { name: 'Coca Cola', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Drinks },
    { name: 'Orange Juice', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Drinks },
    { name: 'Lemonade', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Drinks },
  ],
  pizza: [
    { name: 'Margherita Pizza', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Pizza },
    { name: 'Pepperoni Pizza', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Pizza },
    { name: 'Veggie Pizza', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Pizza },
  ],
  bakery: [
    { name: 'Croissant', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Bakery },
    { name: 'Chocolate Brownie', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Bakery },
    { name: 'Muffin', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Bakery },
  ],
  burger: [
    { name: 'Beef Burger', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Burger },
    { name: 'Chicken Burger', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Burger },
    { name: 'Cheese Burger', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Burger },
  ],
  drinks: [
    { name: 'Coca Cola', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Drinks },
    { name: 'Orange Juice', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Drinks },
    { name: 'Lemonade', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc tellus turpis', image: Drinks },
  ],
};

const Body04 = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const iconStyle = {
    fontSize: 40,
    color: 'black',
    transition: 'color 0.3s ease',
    '&:hover': {
      color: 'red',
    },
  };

  const linkStyle = {
    textDecoration: 'none',
    color: 'black',
    fontWeight: 'bold',
    transition: 'color 0.3s ease',
    '&:hover': {
      color: 'red',
    },
  };

  const handleCategoryClick = (category) => {
    // Prevent default if it's an event, but since we are changing to Box it won't be needed
    setSelectedCategory(category);
  };

  const renderCards = (items) => {
    return items.map((item, index) => (
      <Grid item xs={12} sm={6} md={4} key={index} sx={{ display: 'flex', justifyContent: 'center' }}>
        <Card
          sx={{
            width: '100%',
            maxWidth: 345,
            height: 450,
            backgroundColor: 'rgb(254, 245, 238)',
            boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
            display: 'flex',
            flexDirection: 'column',
            '&:hover': {
              boxShadow: '0px 10px 20px rgba(172, 148, 108, 0.91)',
              transform: 'translateY(-10px)',
              transition: '0.3s ease-in-out',
              backgroundImage: `url(${BackgroundImage01})`,
            },
          }}
        >
          <CardMedia component="img" height="200" image={item.image} alt={item.name} sx={{ objectFit: 'contain', p: 2 }} />
          <CardContent sx={{ flexGrow: 1 }}>
            <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
              {item.name}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              {item.description}
            </Typography>
          </CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 2, alignItems: 'center' }}>
            <Typography variant="h6" color="error" sx={{ fontWeight: 'bold' }}>$15.00</Typography>
            <Box>
              <IconButton size="small" sx={{ color: 'red' }}>
                <AddIcon />
              </IconButton>
              <IconButton size="small" sx={{ color: 'red' }}>
                <AddShoppingCartIcon />
              </IconButton>
            </Box>
          </Box>
        </Card>
      </Grid>
    ));
  };

  return (
    <Box
      sx={{
        textAlign: 'center',
        py: 5,
        backgroundColor: 'rgb(254, 245, 238)',
        backgroundImage: `url(${BackgroundImage})`, // Replace with your background image URL
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
      }}
    >
      <Typography variant="h6" sx={{ color: 'red', fontWeight: 'bold', mb: 2, fontFamily: 'cursive' }}>
        Special Menu
      </Typography>
      <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 4 }}>
        Our Specials Menu
      </Typography>

      <Grid container spacing={2} justifyContent="center">
        <Grid item>
          <Box
            sx={{ ...linkStyle, cursor: 'pointer' }}
            onClick={() => handleCategoryClick('all')}
          >
            <IconButton>
              <MenuIcon sx={iconStyle} />
            </IconButton>
            <Typography
              variant="subtitle1"
              sx={{
                mt: 1,
                color: selectedCategory === 'all' ? 'red' : 'black',
                transition: 'color 0.3s ease',
                '&:hover': { color: 'red' },
              }}
            >
              All
            </Typography>
          </Box>
        </Grid>

        <Grid item>
          <Box
            sx={{ ...linkStyle, cursor: 'pointer' }}
            onClick={() => handleCategoryClick('pizza')}
          >
            <IconButton>
              <LocalPizzaIcon sx={iconStyle} />
            </IconButton>
            <Typography
              variant="subtitle1"
              sx={{
                mt: 1,
                color: selectedCategory === 'pizza' ? 'red' : 'black',
                transition: 'color 0.3s ease',
                '&:hover': { color: 'red' },
              }}
            >
              Pizza
            </Typography>
          </Box>
        </Grid>

        <Grid item>
          <Box
            sx={{ ...linkStyle, cursor: 'pointer' }}
            onClick={() => handleCategoryClick('bakery')}
          >
            <IconButton>
              <BakeryDiningIcon sx={iconStyle} />
            </IconButton>
            <Typography
              variant="subtitle1"
              sx={{
                mt: 1,
                color: selectedCategory === 'bakery' ? 'red' : 'black',
                transition: 'color 0.3s ease',
                '&:hover': { color: 'red' },
              }}
            >
              Bakery
            </Typography>
          </Box>
        </Grid>

        <Grid item>
          <Box
            sx={{ ...linkStyle, cursor: 'pointer' }}
            onClick={() => handleCategoryClick('burger')}
          >
            <IconButton>
              <FastfoodIcon sx={iconStyle} />
            </IconButton>
            <Typography
              variant="subtitle1"
              sx={{
                mt: 1,
                color: selectedCategory === 'burger' ? 'red' : 'black',
                transition: 'color 0.3s ease',
                '&:hover': { color: 'red' },
              }}
            >
              Burger
            </Typography>
          </Box>
        </Grid>

        <Grid item>
          <Box
            sx={{ ...linkStyle, cursor: 'pointer' }}
            onClick={() => handleCategoryClick('drinks')}
          >
            <IconButton>
              <LocalBarIcon sx={iconStyle} />
            </IconButton>
            <Typography
              variant="subtitle1"
              sx={{
                mt: 1,
                color: selectedCategory === 'drinks' ? 'red' : 'black',
                transition: 'color 0.3s ease',
                '&:hover': { color: 'red' },
              }}
            >
              Drinks
            </Typography>
          </Box>
        </Grid>
      </Grid>

      {/* Render cards - ensuring 3 cards per row */}
      <Grid container spacing={4} justifyContent="center" sx={{ mt: 4 }}>
        {renderCards(menuItems[selectedCategory])}
      </Grid>
    </Box>
  );
};

export default Body04;
