import React from 'react';
import { Box, Container, Typography, Grid, Paper, Avatar, IconButton } from '@mui/material';
import { styled } from '@mui/system';
import HeaderBackground from '../../Assests/Home/Body01/Background.jpg';
import TeamMember1 from '../../Assests/Home/Body 07/Female.png';
import TeamMember2 from '../../Assests/Home/Body 07/Male01.png';
import TeamMember3 from '../../Assests/Home/Body 07/Male02.png';
import { Facebook, Twitter, Instagram, LinkedIn } from '@mui/icons-material';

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

const TeamCard = styled(Paper)(({ theme }) => ({
    borderRadius: '20px',
    overflow: 'hidden',
    textAlign: 'center',
    transition: '0.3s',
    '&:hover': {
        transform: 'translateY(-10px)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
        '& .social-overlay': {
            opacity: 1,
            bottom: '20px',
        }
    },
}));

const Team = () => {
    const team = [
        { name: 'Jane Doe', role: 'Executive Chef', image: TeamMember1 },
        { name: 'John Smith', role: 'Master Chef', image: TeamMember2 },
        { name: 'Robert Brown', role: 'Pastry Chef', image: TeamMember3 },
        { name: 'Alice Wilson', role: 'Head Waiter', image: TeamMember1 },
        { name: 'David Miller', role: 'Barista', image: TeamMember2 },
        { name: 'Sophia Chen', role: 'Manager', image: TeamMember3 },
    ];

    return (
        <Box sx={{ bgcolor: 'rgb(254, 245, 238)', pb: 10 }}>
            <PageHeader>
                <Typography variant="h2" fontWeight="800">Our Team</Typography>
                <Typography variant="h6" sx={{ fontFamily: 'cursive', color: 'red' }}>The People Behind Cafeu</Typography>
            </PageHeader>

            <Container maxWidth="lg" sx={{ mt: 10 }}>
                <Box sx={{ textAlign: 'center', mb: 8 }}>
                    <Typography variant="h3" fontWeight="bold" gutterBottom>Meet Our Professional Staff</Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '700px', mx: 'auto' }}>
                        Our team is composed of dedicated professionals who are passionate about providing the best dining experience and high-quality food to our customers.
                    </Typography>
                </Box>

                <Grid container spacing={4}>
                    {team.map((member, i) => (
                        <Grid item xs={12} sm={6} md={4} key={i}>
                            <TeamCard elevation={3}>
                                <Box sx={{ position: 'relative', height: '400px', overflow: 'hidden' }}>
                                    <Box
                                        component="img"
                                        src={member.image}
                                        sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                    {/* Social Icons Overlay */}
                                    <Box
                                        className="social-overlay"
                                        sx={{
                                            position: 'absolute',
                                            bottom: '-50px',
                                            left: '50%',
                                            transform: 'translateX(-50%)',
                                            display: 'flex',
                                            gap: 1,
                                            p: 1.5,
                                            bgcolor: 'white',
                                            borderRadius: '10px',
                                            opacity: 0,
                                            transition: '0.3s'
                                        }}
                                    >
                                        <IconButton size="small" color="error"><Facebook /></IconButton>
                                        <IconButton size="small" color="error"><Twitter /></IconButton>
                                        <IconButton size="small" color="error"><Instagram /></IconButton>
                                        <IconButton size="small" color="error"><LinkedIn /></IconButton>
                                    </Box>
                                </Box>
                                <Box sx={{ p: 4, bgcolor: 'white' }}>
                                    <Typography variant="h5" fontWeight="bold" gutterBottom>{member.name}</Typography>
                                    <Typography variant="body1" color="error" fontWeight="bold">{member.role}</Typography>
                                </Box>
                            </TeamCard>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default Team;
