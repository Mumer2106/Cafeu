import React, { useState } from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, CardMedia, IconButton, Tab, Tabs, Button } from '@mui/material';
import { styled } from '@mui/system';
import HeaderBackground from '../../Assests/Home/Body01/Background.jpg';
import Pizza from '../../Assests/Home/Body04/Pizza/Pizza.png';
import Burger from '../../Assests/Home/Body04/Burger/Burger.png';
import Bakery from '../../Assests/Home/Body04/Bakery/Bakery.png';
import Drinks from '../../Assests/Home/Body04/Drinks/Drinks.png';
import { Add, AddShoppingCart, LocalPizza, Fastfood, BakeryDining, LocalBar, RestaurantMenu } from '@mui/icons-material';

const PageHeader = styled(Box)(({ theme }) => ({
    height: '200px',
    [theme.breakpoints.up('md')]: {
        height: '300px',
    },
    backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${HeaderBackground})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    color: 'white',
    marginTop: '64px',
}));

const menuData = {
    pizza: [
        { id: 1, name: 'Margherita Pizza', price: '$12.00', image: Pizza, desc: 'Classic cheese and tomato' },
        { id: 2, name: 'Pepperoni Pizza', price: '$15.00', image: Pizza, desc: 'Spicy pepperoni with mozzarella' },
        { id: 3, name: 'Veggie Pizza', price: '$13.00', image: Pizza, desc: 'Fresh seasonal vegetables' },
    ],
    burger: [
        { id: 4, name: 'Beef Burger', price: '$10.00', image: Burger, desc: 'Juicy beef patty with lettuce' },
        { id: 5, name: 'Chicken Burger', price: '$9.00', image: Burger, desc: 'Crispy chicken breast patty' },
        { id: 6, name: 'Cheese Burger', price: '$11.00', image: Burger, desc: 'Double cheese smash burger' },
    ],
    bakery: [
        { id: 7, name: 'Fresh Croissant', price: '$4.00', image: Bakery, desc: 'Buttery flaky pastry' },
        { id: 8, name: 'Chocolate Muffin', price: '$3.50', image: Bakery, desc: 'Rich dark chocolate' },
        { id: 9, name: 'Brownie', price: '$5.00', image: Bakery, desc: 'Gooey fudge brownie' },
    ],
    drinks: [
        { id: 10, name: 'Fresh Lemonade', price: '$4.50', image: Drinks, desc: 'Homemade refreshing lemon' },
        { id: 11, name: 'Orange Juice', price: '$5.00', image: Drinks, desc: 'Freshly squeezed oranges' },
        { id: 12, name: 'Iced Coffee', price: '$6.00', image: Drinks, desc: 'Cold brewed premium beans' },
    ],
};

const Menu = () => {
    const [activeTab, setActiveTab] = useState('pizza');

    const handleChange = (event, newValue) => {
        setActiveTab(newValue);
    };

    return (
        <Box sx={{ bgcolor: 'rgb(254, 245, 238)', pb: 10 }}>
            <PageHeader>
                <Typography variant="h2" fontWeight="800" sx={{ fontSize: { xs: '2.5rem', md: '3.75rem' } }}>Our Menu</Typography>
                <Typography variant="h6" sx={{ fontFamily: 'cursive', color: 'red', fontSize: { xs: '1rem', md: '1.25rem' } }}>Discover Delicious Flavors</Typography>
            </PageHeader>

            <Container maxWidth="lg" sx={{ mt: 8 }}>
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 6 }}>
                    <Tabs
                        value={activeTab}
                        onChange={handleChange}
                        variant="scrollable"
                        scrollButtons="auto"
                        allowScrollButtonsMobile
                        centered={false}
                        sx={{
                            '& .MuiTabs-indicator': { backgroundColor: 'red' },
                            '& .MuiTab-root': {
                                fontWeight: 'bold',
                                fontSize: { xs: '0.8rem', sm: '1rem' },
                                minWidth: { xs: '80px', sm: '120px' }
                            },
                            '& .Mui-selected': { color: 'red !important' },
                            maxWidth: '100%'
                        }}
                    >
                        <Tab icon={<LocalPizza />} label="Pizza" value="pizza" />
                        <Tab icon={<Fastfood />} label="Burgers" value="burger" />
                        <Tab icon={<BakeryDining />} label="Bakery" value="bakery" />
                        <Tab icon={<LocalBar />} label="Drinks" value="drinks" />
                    </Tabs>
                </Box>

                <Grid container spacing={4}>
                    {menuData[activeTab].map((item) => (
                        <Grid item xs={12} sm={6} md={4} key={item.id}>
                            <Card
                                sx={{
                                    borderRadius: '20px',
                                    overflow: 'visible',
                                    position: 'relative',
                                    mt: 5,
                                    transition: '0.3s',
                                    '&:hover': { transform: 'translateY(-10px)' }
                                }}
                            >
                                <Box
                                    sx={{
                                        position: 'absolute',
                                        top: '-40px',
                                        left: '50%',
                                        transform: 'translateX(-50%)',
                                        width: '150px',
                                        height: '150px',
                                        zIndex: 2
                                    }}
                                >
                                    <Box component="img" src={item.image} sx={{ width: '100%', filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.2))' }} />
                                </Box>
                                <CardContent sx={{ pt: 15, textAlign: 'center' }}>
                                    <Typography variant="h5" fontWeight="bold" gutterBottom>{item.name}</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{item.desc}</Typography>
                                    <Typography variant="h5" color="error" fontWeight="bold" sx={{ mb: 2 }}>{item.price}</Typography>
                                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                                        <Button variant="contained" color="error" startIcon={<AddShoppingCart />} sx={{ borderRadius: '25px' }}>
                                            Add to Cart
                                        </Button>
                                        <IconButton sx={{ bgcolor: 'white', boxShadow: 1, '&:hover': { bgcolor: '#f5f5f5' } }}>
                                            <Add color="error" />
                                        </IconButton>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                <Box sx={{ mt: 10, bgcolor: 'error.main', borderRadius: '30px', p: { xs: 4, md: 8 }, color: 'white', textAlign: 'center' }}>
                    <Typography variant="h3" fontWeight="bold" gutterBottom>Wanna Taste More?</Typography>
                    <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>Check our daily specials and festive offers!</Typography>
                    <Button variant="contained" sx={{ bgcolor: 'white', color: 'red', fontWeight: 'bold', px: 4, py: 1.5, borderRadius: '30px', '&:hover': { bgcolor: '#eee' } }}>
                        Book a Table
                    </Button>
                </Box>
            </Container>
        </Box>
    );
};

export default Menu;
