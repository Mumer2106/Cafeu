import React, { useState } from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, CardMedia, Button, Avatar, Chip, TextField, Paper } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { styled } from '@mui/system';
import HeaderBackground from '../../Assests/Home/Body01/Background.jpg';
import One from '../../Assests/Footer/one.png';
import Two from '../../Assests/Footer/two.png';
import { AccessTime, Person, Search, ArrowForward } from '@mui/icons-material';

const PageHeader = styled(Box)({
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
});

const blogs = [
    {
        id: 1,
        title: '10 Secrets to Make the Perfect Margherita Pizza',
        author: 'Chef Mario',
        date: 'Jan 12, 2024',
        image: One,
        category: 'Recipe',
        excerpt: 'Discover the traditional Italian way of making the perfect thin-crust pizza in your own kitchen...'
    },
    {
        id: 2,
        title: 'Why Our Beef Burgers are the Talk of the Town',
        author: 'Admin',
        date: 'Jan 10, 2024',
        image: Two,
        category: 'News',
        excerpt: 'It takes more than just meat. It takes passion, prime cuts, and our secret blend of spices...'
    },
];

const Blog = () => {
    const [searchText, setSearchText] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchText.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchText)}`);
        }
    };

    return (
        <Box sx={{ bgcolor: 'rgb(254, 245, 238)', pb: 10 }}>
            <PageHeader>
                <Typography variant="h2" fontWeight="800">Our Blog</Typography>
                <Typography variant="h6" sx={{ fontFamily: 'cursive', color: 'red' }}>Stories, Recipes & News</Typography>
            </PageHeader>

            <Container maxWidth="lg" sx={{ mt: 10 }}>
                <Grid container spacing={4}>
                    <Grid item xs={12} md={8}>
                        <Grid container spacing={4}>
                            {blogs.map((blog) => (
                                <Grid item xs={12} key={blog.id}>
                                    <Card sx={{ borderRadius: '20px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', display: 'flex', flexDirection: { xs: 'column', sm: 'row' } }}>
                                        <CardMedia
                                            component="img"
                                            sx={{ width: { xs: '100%', sm: 300 }, height: { xs: 200, sm: 'auto' } }}
                                            image={blog.image}
                                            alt={blog.title}
                                        />
                                        <CardContent sx={{ p: 4, flex: 1 }}>
                                            <Box sx={{ display: 'flex', gap: 2, mb: 1, color: 'text.secondary' }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                                    <Person sx={{ fontSize: 16, color: 'red' }} />
                                                    <Typography variant="caption">{blog.author}</Typography>
                                                </Box>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                                    <AccessTime sx={{ fontSize: 16, color: 'red' }} />
                                                    <Typography variant="caption">{blog.date}</Typography>
                                                </Box>
                                            </Box>
                                            <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>{blog.title}</Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>{blog.excerpt}</Typography>
                                            <Button
                                                component={Link}
                                                to={`/blog/${blog.id}`}
                                                color="error"
                                                endIcon={<ArrowForward />}
                                            >
                                                Read More
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </Grid>

                    <Grid item xs={12} md={4}>
                        <Box sx={{ position: 'sticky', top: 100 }}>
                            <Paper sx={{ p: 4, borderRadius: '20px', bgcolor: 'white' }}>
                                <Typography variant="h6" fontWeight="bold" sx={{ mb: 3, borderLeft: '4px solid red', pl: 2 }}>Search</Typography>
                                <Box component="form" onSubmit={handleSearch} sx={{ display: 'flex' }}>
                                    <TextField
                                        fullWidth
                                        placeholder="Search..."
                                        size="small"
                                        value={searchText}
                                        onChange={(e) => setSearchText(e.target.value)}
                                    />
                                    <Button type="submit" variant="contained" color="error" sx={{ ml: 1, minWidth: '40px' }}><Search /></Button>
                                </Box>
                            </Paper>
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default Blog;
