import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import { styled } from '@mui/system';
import HeaderBackground from '../../Assests/Home/Body01/Background.jpg';
import { Link } from 'react-router-dom';
import { Send, LocalShipping, Payment, SupportAgent, Verified } from '@mui/icons-material';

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

const ServiceCard = styled(Card)(({ theme }) => ({
    padding: '40px 20px',
    textAlign: 'center',
    borderRadius: '20px',
    height: '100%',
    transition: '0.3s',
    '&:hover': {
        transform: 'translateY(-10px)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
    },
}));

const Services = () => {
    return (
        <Box sx={{ bgcolor: 'rgb(254, 245, 238)', pb: 10 }}>
            <PageHeader>
                <Typography variant="h2" fontWeight="800" sx={{ fontSize: { xs: '2.5rem', md: '3.75rem' } }}>Our Services</Typography>
                <Typography variant="h6" sx={{ fontFamily: 'cursive', color: 'red', fontSize: { xs: '1rem', md: '1.25rem' } }}>What We Offer For You</Typography>
            </PageHeader>

            <Container maxWidth="lg" sx={{ mt: 10 }}>
                <Grid container spacing={4}>
                    {[
                        {
                            icon: <LocalShipping sx={{ fontSize: 60, color: 'red' }} />,
                            title: 'Free Delivery',
                            desc: 'We provide free delivery for all orders over $30 within the city limits.'
                        },
                        {
                            icon: <Payment sx={{ fontSize: 60, color: 'red' }} />,
                            title: 'Easy Payment',
                            desc: 'Pay easily using your credit card, PayPal, or cash on delivery with ease.'
                        },
                        {
                            icon: <SupportAgent sx={{ fontSize: 60, color: 'red' }} />,
                            title: '24/7 Support',
                            desc: 'Our customer support team is always available to help you with your queries.'
                        },
                        {
                            icon: <Verified sx={{ fontSize: 60, color: 'red' }} />,
                            title: 'Quality Food',
                            desc: 'We use the freshest ingredients to ensure the highest quality in every dish.'
                        },
                    ].map((service, i) => (
                        <Grid item xs={12} sm={6} md={3} key={i}>
                            <ServiceCard elevation={2}>
                                <Box sx={{ mb: 3 }}>{service.icon}</Box>
                                <Typography variant="h5" fontWeight="bold" gutterBottom>{service.title}</Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>{service.desc}</Typography>
                                <Button
                                    component={Link}
                                    to={`/services/${i + 1}`}
                                    color="error"
                                    endIcon={<Send />}
                                >
                                    Learn More
                                </Button>
                            </ServiceCard>
                        </Grid>
                    ))}
                </Grid>

                {/* Feature Section borrowed from Home feel */}
                <Box sx={{ mt: 15, bgcolor: 'white', borderRadius: '30px', overflow: 'hidden', boxShadow: 3 }}>
                    <Grid container>
                        <Grid item xs={12} md={6}>
                            <Box
                                sx={{
                                    height: '100%',
                                    minHeight: '400px',
                                    backgroundImage: `url(${HeaderBackground})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }}
                            />
                        </Grid>
                        <Grid item xs={12} md={6} sx={{ p: { xs: 4, md: 8 }, textAlign: { xs: 'center', md: 'left' } }}>
                            <Typography variant="h6" sx={{ color: 'red', fontFamily: 'cursive' }}>Special Features</Typography>
                            <Typography variant="h3" fontWeight="800" sx={{ mb: 3, fontSize: { xs: '2rem', md: '3rem' } }}>Why Choose Cafeu?</Typography>
                            <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.8 }}>
                                At Cafeu, we go beyond just serving food. We provide a complete dining experience tailored to your needs. Our commitment to excellence shows in every service we provide.
                            </Typography>
                            <Grid container spacing={2}>
                                {['Master Chefs', 'Fast Delivery', 'Fresh Ingredients', 'Party Space'].map((item) => (
                                    <Grid item xs={6} key={item}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <Box sx={{ width: 10, height: 10, bgcolor: 'red', borderRadius: '50%' }} />
                                            <Typography fontWeight="bold">{item}</Typography>
                                        </Box>
                                    </Grid>
                                ))}
                            </Grid>
                        </Grid>
                    </Grid>
                </Box>
            </Container>
        </Box>
    );
};

export default Services;
