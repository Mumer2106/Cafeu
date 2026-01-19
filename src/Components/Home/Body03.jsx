import React from "react";
import { Box, Typography, Grid, Card, CardContent, Button } from "@mui/material";
import { Link } from 'react-router-dom';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import { styled } from "@mui/system";
import Image01 from '../../Assests/Home/Body03/AboutUs.png';



const CustomButton = styled(Button)({
  backgroundColor: 'red',
  color: 'white',
  fontWeight: 'bold',
  padding: '10px 20px',
  textTransform: 'uppercase',
  fontSize: '16px',
  '&:hover': {
    backgroundColor: 'darkred',
    boxShadow: '0px 4px 10px rgba(255, 0, 0, 0.6)',
  },
});


const IconContainer = styled(Box)({
  backgroundColor: 'rgb(254, 245, 238)',  // Updated background color
  padding: '10px',
  borderRadius: '50%', // Circular background
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
});

const Body03 = () => {
  return (
    <Box sx={{ padding: { xs: 2, md: 4 } }}>  {/* Responsive padding */}
      <Grid container spacing={2}>
        {/* Image section */}
        <Grid item xs={12} md={6}>
          <img
            src={Image01}  // Use the imported image here
            alt="Experience and Food"
            style={{
              width: '100%',
              height: 'auto',
              borderRadius: '5px',
              objectFit: 'cover',  // Ensures image scaling is responsive
            }}
          />
        </Grid>

        {/* Text section */}
        <Grid item xs={12} md={6}>
          <Typography
            variant="h4"
            sx={{
              color: 'red',
              marginTop: { xs: '2vh', md: '4vh' },  // Responsive margin for small screens
              fontFamily: 'cursive',
            }}
          >
            About Us
          </Typography>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 'bold',
              marginBottom: '16px',
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            Why We Are The Best
          </Typography>
          <Typography
            variant="body1"
            paragraph
            sx={{
              marginBottom: '24px',
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            Quis autem vel eum iure reprehenderit qui in voluptate velit esse qua nihil
            molestiae consequatur, vel illum qui dolorem eum fugiat quvoluptas nulla
            pariatureaque ipsa quae ab illo inventore veritatis et quasi architecto
            beatae vitae dicta sunt explicabo.
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Card sx={{ display: 'flex', alignItems: 'center', padding: '16px' }}>
                <IconContainer sx={{ marginRight: '16px' }}>
                  <RestaurantIcon sx={{ fontSize: 40, color: 'red' }} />
                </IconContainer>
                <CardContent>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 'bold',
                      fontFamily: "'Poppins', sans-serif",
                    }}
                  >
                    Buffet Service
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Qariatureaque ipsa quae a illo inventore veritatis et quasi architecto.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12}>
              <Card sx={{ display: 'flex', alignItems: 'center', padding: '16px' }}>
                <IconContainer sx={{ marginRight: '16px' }}>
                  <EventAvailableIcon sx={{ fontSize: 40, color: 'red' }} />
                </IconContainer>
                <CardContent>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 'bold',
                      fontFamily: "'Poppins', sans-serif",
                    }}
                  >
                    Online Booking
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Qariatureaque ipsa quae a illo inventore veritatis et quasi architecto.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Centered About Us Button */}
          <Box mt={2} sx={{ display: 'flex', justifyContent: 'center' }}>  {/* Center the button */}
            <CustomButton component={Link} to="/aboutus">
              About Us
            </CustomButton>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Body03;
