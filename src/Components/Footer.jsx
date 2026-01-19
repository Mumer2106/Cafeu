import React from 'react';
import { Box, Container, Grid, Typography, TextField, Button, IconButton } from '@mui/material';
import { Instagram, Facebook, Twitter, Mail, Phone, LocationOn } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import One from '../Assests/Footer/one.png';
import Two from '../Assests/Footer/two.png';
import Three from '../Assests/Footer/three.png';
import Four from '../Assests/Footer/four.png';
import Five from '../Assests/Footer/five.png';
import Six from '../Assests/Footer/six.png';
import BackgroundImage from '../Assests/Footer/BackgroundImage.png';

const Footer = () => {
  return (
    <Box sx={{ bgcolor: '#1E1E1E', color: 'white', padding: '40px 0', backgroundImage: `url(${BackgroundImage})` }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Contact Information Section */}
          <Grid item xs={12} md={4}>
            <Typography variant="h5" sx={{ mb: 2 }}>
              Cafeu
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Lorem ipsum dolor sit consectetur, ame adipiscing elit, sed do
            </Typography>
            <Typography variant="body2" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
              <LocationOn sx={{ mr: 1 }} />
              <strong>123 Food Street, City, Pakistan</strong>
            </Typography>
            <Typography variant="body2" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
              <Mail sx={{ mr: 1 }} />
              <a href="mailto:nfo@example.com" style={{ color: 'white', textDecoration: 'none' }}>
                musheraz.123@gmail.com <br /> musheraz06@gmail.com
              </a>
            </Typography>
            <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
              <Phone sx={{ mr: 1 }} />
              <strong></strong> +92 320 9972456 <br /> +92 310 5304169
            </Typography>
          </Grid>

          {/* Combined Quick Links, Instagram, and Subscribe Section */}
          <Grid item xs={12} md={8}>
            <Grid container spacing={2}>
              {/* Quick Links Section */}
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="h5" sx={{ mb: 2 }}>
                  Quick Links
                </Typography>
                {[
                  { name: 'About Us', path: '/aboutus' },
                  { name: 'Menu', path: '/menu' },
                  { name: 'Blogs', path: '/blog' },
                  { name: 'FAQ', path: '/faqs' },
                  { name: 'Services', path: '/services' },
                  { name: 'Gallery', path: '/gallery' },
                  { name: 'Contact Us', path: '/contact' }
                ].map((link) => (
                  <Typography key={link.name} variant="body2" sx={{ mb: 1 }}>
                    <Link to={link.path} style={{ color: 'white', textDecoration: 'none' }}>
                      {link.name}
                    </Link>
                  </Typography>
                ))}
              </Grid>

              {/* Instagram Section */}
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="h5" sx={{ mb: 2 }}>
                  Instagram
                </Typography>
                <Grid container spacing={1}>
                  {[One, Two, Three, Four, Five, Six].map((url, index) => (
                    <Grid item xs={4} key={index}>
                      <Box
                        sx={{
                          bgcolor: 'gray',
                          height: 100,
                          borderRadius: '4px',
                          backgroundImage: `url('${url}')`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                        }}
                      />
                    </Grid>
                  ))}
                </Grid>
              </Grid>

              {/* Subscribe Section */}
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="h5" sx={{ mb: 2 }}>
                  Subscribe
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  Lorem ipsum dolor sit consectetur adipisicing elit, sed eiusmod tempor incididunt ut labore et
                </Typography>
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      variant="outlined"
                      placeholder="Enter Your Email"
                      sx={{
                        bgcolor: 'white',
                        borderRadius: 1,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      variant="contained"
                      color="error"
                      fullWidth
                      sx={{
                        transition: '0.3s',
                        '&:hover': {
                          boxShadow: '0 4px 20px rgba(255, 0, 0, 0.5)',
                          transform: 'translateY(-2px)',
                        },
                      }}
                    >
                      Subscribe
                    </Button>
                  </Grid>
                </Grid>
                {/* Social Media Icons */}
                <Box sx={{ display: 'flex', justifyContent: { xs: 'center', md: 'flex-start' }, mt: 3, gap: 2 }}>
                  {[
                    { icon: <Instagram />, href: '#' },
                    { icon: <Facebook />, href: '#' },
                    { icon: <Twitter />, href: '#' }
                  ].map((social, i) => (
                    <IconButton
                      key={i}
                      href={social.href}
                      sx={{
                        color: 'white',
                        border: '1px solid rgba(255,255,255,0.2)',
                        '&:hover': { bgcolor: 'error.main', borderColor: 'error.main' }
                      }}
                    >
                      {social.icon}
                    </IconButton>
                  ))}
                </Box>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>

      {/* Copyright Section */}
      <Box sx={{ textAlign: 'center', padding: '20px 0' }}>
        <Typography variant="body2" sx={{ color: 'gray' }}>
          © Copyright Cafeu. 2024 All Right Reserved
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
