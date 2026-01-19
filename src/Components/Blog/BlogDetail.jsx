import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Box, Container, Typography, Grid, Button, Avatar, Divider, Paper } from '@mui/material';
import { styled } from '@mui/system';
import { AccessTime, Person, ArrowBack, Facebook, Twitter, Instagram } from '@mui/icons-material';
import HeaderBackground from '../../Assests/Home/Body01/Background.jpg';
import One from '../../Assests/Footer/one.png';
import Two from '../../Assests/Footer/two.png';

const PageHeader = styled(Box)({
    height: '400px',
    backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${HeaderBackground})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    color: 'white',
    marginTop: '64px',
    textAlign: 'center',
    padding: '0 20px'
});

const blogs = [
    {
        id: 1,
        title: '10 Secrets to Make the Perfect Margherita Pizza',
        author: 'Chef Mario',
        date: 'Jan 12, 2024',
        image: One,
        category: 'Recipe',
        content: `Making the perfect Margherita pizza is an art form. It starts with the dough - a simple mix of flour, water, yeast, and salt, but the secret lies in the fermentation process. Allow your dough to rest for at least 24 hours in the fridge to develop a deep, complex flavor.

Next, the sauce. Don't use canned pizza sauce. Instead, use San Marzano tomatoes, crushed by hand, with just a pinch of salt. The sweetness of these tomatoes is what makes an authentic Margherita.

Finally, the mozzarella. Fresh mozzarella di bufala is the gold standard. Drape it over the sauce along with some fresh basil leaves and a drizzle of extra virgin olive oil. Bake it in a blistering hot oven, and you'll have a slice of Naples right in your home.`
    },
    {
        id: 2,
        title: 'Why Our Beef Burgers are the Talk of the Town',
        author: 'Admin',
        date: 'Jan 10, 2024',
        image: Two,
        category: 'News',
        content: `What makes a great burger? At Cafeu, we believe it's the harmony of ingredients. We start with 100% prime beef, ground daily to ensure maximum freshness and the perfect lean-to-fat ratio.

But the meat is just the beginning. Our buns are baked fresh every morning - soft, buttery brioche that holds up to the juiciest patty. We layer our burgers with crisp, local lettuce, vine-ripened tomatoes, and our signature secret sauce that's been perfected over years.

Experience the difference when every component is treated with respect. Our Beef Burgers aren't just a meal; they're a testament to our commitment to quality.`
    },
];

const BlogDetail = () => {
    const { id } = useParams();
    const blog = blogs.find(b => b.id === parseInt(id)) || blogs[0];

    return (
        <Box sx={{ bgcolor: 'rgb(254, 245, 238)', pb: 10 }}>
            <PageHeader>
                <Typography variant="overline" sx={{ color: 'red', fontWeight: 'bold', fontSize: '1.2rem' }}>{blog.category}</Typography>
                <Typography variant="h2" fontWeight="800" sx={{ mb: 2, maxWidth: '800px', fontSize: { xs: '2.5rem', md: '3.5rem' } }}>{blog.title}</Typography>
                <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Person sx={{ color: 'red' }} />
                        <Typography>{blog.author}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <AccessTime sx={{ color: 'red' }} />
                        <Typography>{blog.date}</Typography>
                    </Box>
                </Box>
            </PageHeader>

            <Container maxWidth="md" sx={{ mt: -10 }}>
                <Paper sx={{ p: { xs: 3, md: 8 }, borderRadius: '30px', boxShadow: '0 20px 50px rgba(0,0,0,0.1)' }}>
                    <Box component="img" src={blog.image} sx={{ width: '100%', borderRadius: '20px', mb: 5, boxShadow: 3 }} />

                    <Typography variant="body1" sx={{ fontSize: '1.2rem', lineHeight: 1.8, color: '#444', whiteSpace: 'pre-line' }}>
                        {blog.content}
                    </Typography>

                    <Divider sx={{ my: 6 }} />

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 3 }}>
                        <Button
                            component={Link}
                            to="/blog"
                            startIcon={<ArrowBack />}
                            sx={{ color: 'black', fontWeight: 'bold' }}
                        >
                            Back to Blogs
                        </Button>
                        <Box sx={{ display: 'flex', gap: 2 }}>
                            <Typography fontWeight="bold">Share:</Typography>
                            <Instagram sx={{ cursor: 'pointer', '&:hover': { color: 'red' } }} />
                            <Twitter sx={{ cursor: 'pointer', '&:hover': { color: 'red' } }} />
                            <Facebook sx={{ cursor: 'pointer', '&:hover': { color: 'red' } }} />
                        </Box>
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
};

export default BlogDetail;
