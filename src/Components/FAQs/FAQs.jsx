import React from 'react';
import { Box, Container, Typography, Accordion, AccordionSummary, AccordionDetails, Grid, Paper } from '@mui/material';
import { ExpandMore, HelpOutline, SupportAgent, LocalPhone } from '@mui/icons-material';
import { styled } from '@mui/system';
import HeaderBackground from '../../Assests/Home/Body01/Background.jpg';

const PageHeader = styled(Box)(({ theme }) => ({
    height: '300px',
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

const FAQCard = styled(Accordion)(({ theme }) => ({
    marginBottom: '15px',
    borderRadius: '15px !important',
    boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
    '&:before': { display: 'none' },
}));

const SupportCard = styled(Paper)(({ theme }) => ({
    padding: '40px',
    textAlign: 'center',
    borderRadius: '20px',
    bgcolor: 'white',
    transition: '0.3s',
    '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }
}));

const FAQs = () => {
    const faqs = [
        { q: 'How can I place an order?', a: 'You can place an order directly through our website, mobile app, or by calling our delivery hotline.' },
        { q: 'What are your delivery hours?', a: 'Our delivery service is available from 9:00 AM to 10:00 PM every day.' },
        { q: 'Do you offer vegan options?', a: 'Yes, we have a variety of vegan and vegetarian dishes clearly marked on our menu.' },
        { q: 'Can I book a table in advance?', a: 'Absolutely! You can book a table via our online booking system or by phone.' },
        { q: 'Is there a minimum order for delivery?', a: 'A minimum order of $20 applies for all delivery services within the city.' },
    ];

    return (
        <Box sx={{ bgcolor: 'rgb(254, 245, 238)', pb: 10 }}>
            <PageHeader>
                <Typography variant="h2" fontWeight="800">FAQs</Typography>
                <Typography variant="h6" sx={{ fontFamily: 'cursive', color: 'red' }}>Got Questions? We Have Answers</Typography>
            </PageHeader>

            <Container maxWidth="lg" sx={{ mt: 10 }}>
                <Grid container spacing={6}>
                    <Grid item xs={12} md={8}>
                        <Typography variant="h4" fontWeight="bold" sx={{ mb: 4 }}>Common Questions</Typography>
                        {faqs.map((faq, i) => (
                            <FAQCard key={i}>
                                <AccordionSummary expandIcon={<ExpandMore color="error" />}>
                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                        <HelpOutline sx={{ mr: 2, color: 'red' }} />
                                        <Typography variant="h6" fontWeight="bold">{faq.q}</Typography>
                                    </Box>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography variant="body1" color="text.secondary" sx={{ pl: 5 }}>{faq.a}</Typography>
                                </AccordionDetails>
                            </FAQCard>
                        ))}
                    </Grid>

                    <Grid item xs={12} md={4}>
                        <Typography variant="h4" fontWeight="bold" sx={{ mb: 4 }}>Support</Typography>
                        <SupportCard elevation={1}>
                            <SupportAgent sx={{ fontSize: 60, color: 'red', mb: 2 }} />
                            <Typography variant="h5" fontWeight="bold" gutterBottom>Need More Help?</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                Can't find the answer you're looking for? Contact our friendly support team.
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'red' }}>
                                <LocalPhone sx={{ mr: 1 }} />
                                <Typography variant="h6" fontWeight="bold">+92 320 9972456</Typography>
                            </Box>
                        </SupportCard>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default FAQs;
