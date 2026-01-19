import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Box, Container, Typography, Grid, Button, Paper, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { styled } from '@mui/system';
import { CheckCircle, LocalShipping, Payment, SupportAgent, Verified, ArrowBack, PhoneInTalk } from '@mui/icons-material';
import HeaderBackground from '../../Assests/Home/Body01/Background.jpg';

const PageHeader = styled(Box)({
    height: '350px',
    backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${HeaderBackground})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    color: 'white',
    marginTop: '64px',
});

const services = [
    {
        id: 1,
        title: 'Free Delivery',
        icon: <LocalShipping sx={{ fontSize: 80, color: 'red' }} />,
        detail: 'We understand that sometimes you want to enjoy Cafeu in the comfort of your own home. That\'s why we offer fast, reliable, and free delivery on all orders over $30.',
        features: ['Delivery within 30-45 minutes', 'Real-time tracking', 'Contactless delivery option', 'City-wide coverage']
    },
    {
        id: 2,
        title: 'Easy Payment',
        icon: <Payment sx={{ fontSize: 80, color: 'red' }} />,
        detail: 'Hassle-free dining starts with hassle-free payment. We accept all major credit cards, digital wallets, and provide secure online payment options.',
        features: ['Splitting bills made easy', 'Multiple payment methods', 'Instant receipts', 'Secure transactions']
    },
    {
        id: 3,
        title: '24/7 Support',
        icon: <SupportAgent sx={{ fontSize: 80, color: 'red' }} />,
        detail: 'Our dedicated customer support team is always ready to assist you. Whether it\'s a question about your order or help with a booking, we are just a call away.',
        features: ['Dedicated support line', 'Quick response time', 'Issue resolution', 'Feedback management']
    },
    {
        id: 4,
        title: 'Quality Food',
        icon: <Verified sx={{ fontSize: 80, color: 'red' }} />,
        detail: 'Quality is at the heart of everything we do. From sourcing ingredients to the final plate presentation, we maintain the highest standards of culinary excellence.',
        features: ['Fresh daily ingredients', 'Certified Master Chefs', 'Hygienic preparation', 'Nutritional balance']
    }
];

const ServiceDetail = () => {
    const { id } = useParams();
    const service = services.find(s => s.id === parseInt(id)) || services[0];

    return (
        <Box sx={{ bgcolor: 'rgb(254, 245, 238)', pb: 10 }}>
            <PageHeader>
                <Typography variant="h2" fontWeight="800">{service.title}</Typography>
                <Typography variant="h6" sx={{ fontFamily: 'cursive', color: 'red' }}>Excellence in every detail</Typography>
            </PageHeader>

            <Container maxWidth="lg" sx={{ mt: 10 }}>
                <Grid container spacing={6}>
                    <Grid item xs={12} md={5}>
                        <Paper sx={{ p: 5, borderRadius: '30px', textAlign: 'center', boxShadow: 3 }}>
                            <Box sx={{ mb: 4 }}>{service.icon}</Box>
                            <Typography variant="h4" fontWeight="bold" gutterBottom>{service.title}</Typography>
                            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>{service.detail}</Typography>
                            <Button
                                variant="contained"
                                color="error"
                                size="large"
                                startIcon={<PhoneInTalk />}
                                sx={{ borderRadius: '30px', px: 4 }}
                            >
                                Contact Us
                            </Button>
                        </Paper>
                    </Grid>

                    <Grid item xs={12} md={7}>
                        <Typography variant="h4" fontWeight="bold" sx={{ mb: 4 }}>Key Features of our {service.title}</Typography>
                        <List>
                            {service.features.map((feature, index) => (
                                <ListItem key={index} sx={{ mb: 2, bgcolor: 'white', borderRadius: '15px', boxShadow: 1 }}>
                                    <ListItemIcon>
                                        <CheckCircle sx={{ color: 'red' }} />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary={feature}
                                        primaryTypographyProps={{ fontWeight: 'bold', fontSize: '1.1rem' }}
                                    />
                                </ListItem>
                            ))}
                        </List>

                        <Box sx={{ mt: 6 }}>
                            <Button
                                component={Link}
                                to="/services"
                                startIcon={<ArrowBack />}
                                sx={{ color: 'black', fontWeight: 'bold' }}
                            >
                                Back to All Services
                            </Button>
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default ServiceDetail;
