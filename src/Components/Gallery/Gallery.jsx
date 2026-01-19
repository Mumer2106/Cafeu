import React, { useState } from 'react';
import { Box, Container, Typography, Grid, Paper, Tabs, Tab, ImageList, ImageListItem, IconButton } from '@mui/material';
import { styled } from '@mui/system';
import HeaderBackground from '../../Assests/Home/Body01/Background.jpg';
import One from '../../Assests/Footer/one.png';
import Two from '../../Assests/Footer/two.png';
import { Visibility, Search } from '@mui/icons-material';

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

const GalleryItem = styled(Box)(({ theme }) => ({
    position: 'relative',
    cursor: 'pointer',
    overflow: 'hidden',
    borderRadius: '15px',
    '&:hover': {
        '& img': {
            transform: 'scale(1.1)',
            filter: 'brightness(0.7)',
        },
        '& .hover-overlay': {
            opacity: 1,
        }
    },
    '& img': {
        transition: '0.4s',
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    }
}));

const images = [
    { img: One, category: 'Food' },
    { img: Two, category: 'Interior' },
    { img: One, category: 'Drinks' },
    { img: Two, category: 'Food' },
    { img: One, category: 'Interior' },
    { img: Two, category: 'Drinks' },
    { img: One, category: 'Food' },
    { img: Two, category: 'Interior' },
    { img: One, category: 'Drinks' },
];

const Gallery = () => {
    const [tab, setTab] = useState('All');

    const filteredImages = tab === 'All' ? images : images.filter(img => img.category === tab);

    return (
        <Box sx={{ bgcolor: 'rgb(254, 245, 238)', pb: 10 }}>
            <PageHeader>
                <Typography variant="h2" fontWeight="800">Gallery</Typography>
                <Typography variant="h6" sx={{ fontFamily: 'cursive', color: 'red' }}>A Glimpse of Delight</Typography>
            </PageHeader>

            <Container maxWidth="lg" sx={{ mt: 8 }}>
                <Tabs
                    value={tab}
                    onChange={(e, v) => setTab(v)}
                    centered
                    sx={{
                        mb: 6,
                        '& .MuiTabs-indicator': { bgcolor: 'red' },
                        '& .MuiTab-root': { fontWeight: 'bold' },
                        '& .Mui-selected': { color: 'red !important' }
                    }}
                >
                    {['All', 'Food', 'Interior', 'Drinks'].map(cat => (
                        <Tab key={cat} label={cat} value={cat} />
                    ))}
                </Tabs>

                <Grid container spacing={3}>
                    {filteredImages.map((item, i) => (
                        <Grid item xs={12} sm={6} md={4} key={i}>
                            <GalleryItem>
                                <img src={item.img} alt={`Gallery ${i}`} />
                                <Box
                                    className="hover-overlay"
                                    sx={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        width: '100%',
                                        height: '100%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        opacity: 0,
                                        transition: '0.3s',
                                        color: 'white',
                                    }}
                                >
                                    <IconButton sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.2)', mb: 1 }}>
                                        <Visibility />
                                    </IconButton>
                                    <Typography variant="h6" fontWeight="bold">{item.category}</Typography>
                                </Box>
                            </GalleryItem>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default Gallery;
