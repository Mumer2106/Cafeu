import React, { useState, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { Box, Container, Typography, Grid, Card, CardContent, CardMedia, Button, TextField, Paper } from '@mui/material';
import { Search as SearchIcon, ArrowForward } from '@mui/icons-material';
import { styled } from '@mui/system';
import HeaderBackground from '../Assests/Home/Body01/Background.jpg';

// Dummy data for searching
const allContent = [
    { type: 'Menu', name: 'Margherita Pizza', description: 'Classic tomato and mozzarella pizza', path: '/menu' },
    { type: 'Menu', name: 'Beef Burger', description: 'Juicy beef patty with special sauce', path: '/menu' },
    { type: 'Blog', name: '10 Secrets to Make the Perfect Margherita Pizza', description: 'Discover the traditional Italian way...', path: '/blog' },
    { type: 'Service', name: 'Buffet Service', description: 'Quality buffet for your events', path: '/services' },
    { type: 'Service', name: 'Online Booking', description: 'Book your table online easily', path: '/services' },
    { type: 'Blog', name: 'Why Our Beef Burgers are the Talk of the Town', description: 'It takes more than just meat...', path: '/blog' },
];

const PageHeader = styled(Box)(({ theme }) => ({
    height: '180px',
    [theme.breakpoints.up('md')]: {
        height: '250px',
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

const SearchResults = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const initialQuery = queryParams.get('q') || '';

    const [searchQuery, setSearchQuery] = useState(initialQuery);
    const [results, setResults] = useState([]);

    useEffect(() => {
        if (initialQuery) {
            const filtered = allContent.filter(item =>
                item.name.toLowerCase().includes(initialQuery.toLowerCase()) ||
                item.description.toLowerCase().includes(initialQuery.toLowerCase())
            );
            setResults(filtered);
        }
    }, [initialQuery]);

    const handleSearch = (e) => {
        e.preventDefault();
        const filtered = allContent.filter(item =>
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setResults(filtered);
    };

    return (
        <Box sx={{ bgcolor: 'rgb(254, 245, 238)', minHeight: '100vh', pb: 10 }}>
            <PageHeader>
                <Typography variant="h3" fontWeight="800" sx={{ fontSize: { xs: '2rem', md: '3rem' } }}>Search Results</Typography>
                <Typography variant="h6" sx={{ fontFamily: 'cursive', color: 'red', fontSize: { xs: '1rem', md: '1.25rem' } }}>Everything you're looking for</Typography>
            </PageHeader>

            <Container maxWidth="md" sx={{ mt: 5 }}>
                <Paper component="form" onSubmit={handleSearch} sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', mb: 5, borderRadius: '30px', boxShadow: 3 }}>
                    <TextField
                        fullWidth
                        placeholder="Search for food, blogs, or services..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        sx={{ ml: 2, flex: 1, '& fieldset': { border: 'none' } }}
                    />
                    <Button
                        type="submit"
                        variant="contained"
                        color="error"
                        sx={{ borderRadius: '30px', px: 4, py: 1.5 }}
                    >
                        <SearchIcon sx={{ mr: 1 }} /> Search
                    </Button>
                </Paper>

                <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>
                    {results.length} results for "{searchQuery || initialQuery}"
                </Typography>

                <Grid container spacing={3}>
                    {results.map((item, index) => (
                        <Grid item xs={12} key={index}>
                            <Card sx={{ borderRadius: '15px', display: 'flex', p: 2, '&:hover': { transform: 'scale(1.02)', transition: '0.3s' } }}>
                                <CardContent sx={{ flex: 1 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                        <Typography variant="caption" sx={{ color: 'red', fontWeight: 'bold', textTransform: 'uppercase' }}>
                                            {item.type}
                                        </Typography>
                                    </Box>
                                    <Typography variant="h6" fontWeight="bold">{item.name}</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{item.description}</Typography>
                                    <Button
                                        component={Link}
                                        to={item.path}
                                        variant="outlined"
                                        color="error"
                                        size="small"
                                        endIcon={<ArrowForward />}
                                    >
                                        Go to {item.type}
                                    </Button>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                    {results.length === 0 && (
                        <Box sx={{ textAlign: 'center', width: '100%', mt: 5 }}>
                            <Typography variant="h6" color="text.secondary">No results found. Try something else!</Typography>
                        </Box>
                    )}
                </Grid>
            </Container>
        </Box>
    );
};

export default SearchResults;
