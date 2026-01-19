import React from 'react';
import { Box, Container, Typography, Grid, TextField, Button, Paper, Card, CardContent } from '@mui/material';
import { styled } from '@mui/system';
import HeaderBackground from '../../Assests/Home/Body01/Background.jpg';
import { Phone, Email, LocationOn, Send, WatchLater } from '@mui/icons-material';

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

const InfoCard = styled(Paper)(({ theme }) => ({
    padding: '30px',
    display: 'flex',
    alignItems: 'center',
    borderRadius: '15px',
    height: '100%',
    transition: '0.3s',
    '&:hover': {
        transform: 'translateY(-5px)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    },
}));

const Contact = () => {
    return (
        <Box sx={{ bgcolor: 'rgb(254, 245, 238)', pb: 10 }}>
            <PageHeader>
                <Typography variant="h2" fontWeight="800" sx={{ fontSize: { xs: '2.5rem', md: '3.75rem' } }}>Contact Us</Typography>
                <Typography variant="h6" sx={{ fontFamily: 'cursive', color: 'red', fontSize: { xs: '1rem', md: '1.25rem' } }}>Get In Touch With Cafeu</Typography>
            </PageHeader>

            <Container maxWidth="lg" sx={{ mt: 10 }}>
                <Grid container spacing={4} sx={{ mb: 10 }}>
                    {[
                        { icon: <Phone sx={{ fontSize: 40, color: 'red' }} />, title: 'Call Us Now', detail: '+92 320 9972456', sub: '24/7 Support available' },
                        { icon: <Email sx={{ fontSize: 40, color: 'red' }} />, title: 'Email Address', detail: 'info@cafeu.com', sub: 'We reply within 24h' },
                        { icon: <LocationOn sx={{ fontSize: 40, color: 'red' }} />, title: 'Our Location', detail: '123 Food Street, City', sub: 'Visit us anytime' },
                    ].map((item, i) => (
                        <Grid item xs={12} md={4} key={i}>
                            <InfoCard elevation={2}>
                                <Box sx={{ mr: 3 }}>{item.icon}</Box>
                                <Box>
                                    <Typography variant="h6" fontWeight="bold">{item.title}</Typography>
                                    <Typography variant="body1" sx={{ color: 'red', fontWeight: 'bold' }}>{item.detail}</Typography>
                                    <Typography variant="body2" color="text.secondary">{item.sub}</Typography>
                                </Box>
                            </InfoCard>
                        </Grid>
                    ))}
                </Grid>

                <Grid container spacing={6}>
                    {/* Contact Form */}
                    <Grid item xs={12} md={6}>
                        <Card sx={{ p: { xs: 3, md: 4 }, borderRadius: '20px', boxShadow: 3 }}>
                            <Typography variant="h4" fontWeight="800" sx={{ mb: 1, fontSize: { xs: '1.75rem', md: '2.125rem' } }}>Send a Message</Typography>
                            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                                Fill out the form below and our team will get back to you shortly.
                            </Typography>
                            <Box component="form">
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={6}>
                                        <TextField fullWidth label="First Name" variant="outlined" sx={{ bgcolor: '#fafafa' }} />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField fullWidth label="Last Name" variant="outlined" sx={{ bgcolor: '#fafafa' }} />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <TextField fullWidth label="Email Address" variant="outlined" sx={{ bgcolor: '#fafafa' }} />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <TextField fullWidth label="Subject" variant="outlined" sx={{ bgcolor: '#fafafa' }} />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <TextField fullWidth label="Message" multiline rows={4} variant="outlined" sx={{ bgcolor: '#fafafa' }} />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <Button
                                            variant="contained"
                                            color="error"
                                            size="large"
                                            endIcon={<Send />}
                                            sx={{
                                                mt: 2,
                                                py: 1.5,
                                                px: 6,
                                                borderRadius: '30px',
                                                fontWeight: 'bold',
                                                boxShadow: '0 10px 20px rgba(211, 47, 47, 0.3)'
                                            }}
                                        >
                                            Submit Message
                                        </Button>
                                    </Grid>
                                </Grid>
                            </Box>
                        </Card>
                    </Grid>

                    {/* Map & Hours */}
                    <Grid item xs={12} md={6}>
                        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                            <Box sx={{
                                borderRadius: '20px',
                                overflow: 'hidden',
                                boxShadow: 3,
                                flexGrow: 1,
                                minHeight: '400px',
                                position: 'relative',
                                background: '#eee' // Placeholder color while loading
                            }}>
                                <iframe
                                    title="Cafeu Location"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108844.75549065662!2d74.24151390465493!3d31.51356891822393!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190483e58107d9%3A0xc202c60775162725!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1705256034151!5m2!1sen!2s"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, display: 'block', minHeight: '400px' }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </Box>

                            <Paper sx={{ mt: 4, p: 4, borderRadius: '20px', bgcolor: 'white', display: 'flex', alignItems: 'center' }}>
                                <WatchLater sx={{ fontSize: 50, color: 'red', mr: 3 }} />
                                <Box>
                                    <Typography variant="h6" fontWeight="bold">Our Opening Hours</Typography>
                                    <Typography variant="body1" sx={{ color: 'red' }}>Mon - Sat: 09:00 AM - 10:00 PM</Typography>
                                    <Typography variant="body1" sx={{ color: 'red' }}>Sunday: 10:00 AM - 08:00 PM</Typography>
                                </Box>
                            </Paper>
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default Contact;