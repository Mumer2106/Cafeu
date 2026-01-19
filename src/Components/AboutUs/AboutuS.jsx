import React from 'react';
import { Box, Container, Typography, Grid, Paper, IconButton } from '@mui/material';
import { styled } from '@mui/system';
import HeaderBackground from '../../Assests/Home/Body01/Background.jpg'; // Using existing asset
import AboutImage from '../../Assests/Home/Body03/AboutUs.png';
import TeamMember1 from '../../Assests/Home/Body 07/Female.png';
import TeamMember2 from '../../Assests/Home/Body 07/Male01.png';
import TeamMember3 from '../../Assests/Home/Body 07/Male02.png';
import { Restaurant, Groups, Verified, LocalCafe } from '@mui/icons-material';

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

const StatBox = styled(Paper)(({ theme }) => ({
  padding: '30px',
  textAlign: 'center',
  borderRadius: '15px',
  transition: 'transform 0.3s',
  '&:hover': {
    transform: 'translateY(-10px)',
  },
}));

const AboutUs = () => {
  return (
    <Box sx={{ bgcolor: 'rgb(254, 245, 238)', pb: 10 }}>
      <PageHeader>
        <Typography variant="h2" fontWeight="800" sx={{ fontSize: { xs: '2.5rem', md: '3.75rem' } }}>About Us</Typography>
        <Typography variant="h6" sx={{ fontFamily: 'cursive', color: 'red', fontSize: { xs: '1rem', md: '1.25rem' } }}>Home / About Us</Typography>
      </PageHeader>

      <Container maxWidth="lg" sx={{ mt: 10 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src={AboutImage}
              sx={{
                width: '100%',
                borderRadius: '20px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ color: 'red', fontFamily: 'cursive', fontWeight: 'bold' }}>
              Our Story
            </Typography>
            <Typography variant="h3" fontWeight="800" gutterBottom sx={{ fontSize: { xs: '2rem', md: '3rem' } }}>
              We Serve The Best Quick <br /> Food In The Town
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4, lineHeight: 1.8 }}>
              Cafeu started with a simple mission: to bring authentic flavors and high-quality ingredients to your table. Our chefs are passionate about creating memorable dining experiences, whether you're looking for a quick bite or a relaxed meal with friends.
            </Typography>

            <Grid container spacing={2}>
              {[
                { icon: <Restaurant color="error" />, title: 'Fresh Food', desc: 'Prepared daily with local ingredients' },
                { icon: <Verified color="error" />, title: 'Best Quality', desc: 'Premium standards in every dish' }
              ].map((item, i) => (
                <Grid item xs={12} sm={6} key={i}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box sx={{ bgcolor: 'white', p: 1, borderRadius: '50%', mr: 2, boxShadow: 1 }}>{item.icon}</Box>
                    <Box>
                      <Typography variant="subtitle1" fontWeight="bold">{item.title}</Typography>
                      <Typography variant="body2" color="text.secondary">{item.desc}</Typography>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>

        <Box sx={{ mt: 12 }}>
          <Grid container spacing={4}>
            {[
              { icon: <LocalCafe sx={{ fontSize: 40 }} />, count: '150+', label: 'Daily Coffee' },
              { icon: <Groups sx={{ fontSize: 40 }} />, count: '2000+', label: 'Happy Customers' },
              { icon: <Restaurant sx={{ fontSize: 40 }} />, count: '50+', label: 'Expert Chefs' },
              { icon: <Verified sx={{ fontSize: 40 }} />, count: '10+', label: 'Years Experience' },
            ].map((stat, i) => (
              <Grid item xs={6} md={3} key={i}>
                <StatBox elevation={2}>
                  <Box sx={{ color: 'red', mb: 2 }}>{stat.icon}</Box>
                  <Typography variant="h4" fontWeight="bold">{stat.count}</Typography>
                  <Typography variant="body1" color="text.secondary">{stat.label}</Typography>
                </StatBox>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box sx={{ mt: 12, textAlign: 'center' }}>
          <Typography variant="h3" fontWeight="800" gutterBottom>Meet Our Experts</Typography>
          <Typography variant="h6" sx={{ color: 'red', fontFamily: 'cursive', mb: 6 }}>Professional Chefs</Typography>
          <Grid container spacing={4}>
            {[
              { name: 'Jane Doe', role: 'Head Chef', img: TeamMember1 },
              { name: 'John Smith', role: 'Sous Chef', img: TeamMember2 },
              { name: 'Robert Brown', role: 'Executive Chef', img: TeamMember3 },
            ].map((member, i) => (
              <Grid item xs={12} sm={4} key={i}>
                <Paper sx={{ p: 0, borderRadius: '20px', overflow: 'hidden', boxShadow: 3 }}>
                  <Box component="img" src={member.img} sx={{ width: '100%', height: '350px', objectFit: 'cover' }} />
                  <Box sx={{ p: 3 }}>
                    <Typography variant="h5" fontWeight="bold">{member.name}</Typography>
                    <Typography variant="body1" color="error">{member.role}</Typography>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default AboutUs;
