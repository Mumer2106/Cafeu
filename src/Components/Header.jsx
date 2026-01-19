import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, IconButton, Menu, MenuItem, Box, Button, TextField, Drawer, List, ListItem, ListItemText, Collapse } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Phone, KeyboardArrowDown, Menu as MenuIcon, ExpandLess, ExpandMore } from '@mui/icons-material';
import Logo from '../Assests/Header/logo.png'; // Ensure this path is correct

const Header = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [searchVisible, setSearchVisible] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(false);
  const navigate = useNavigate();

  // Handle menu open/close for desktop "Pages"
  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // Handle mobile drawer open/close
  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handlePagesToggle = () => {
    setPagesOpen(!pagesOpen);
  };

  // Handle search icon click
  const handleSearchIconClick = () => {
    setSearchVisible(!searchVisible);
  };

  // Handle search form submit
  const handleSearchSubmit = (event) => {
    event.preventDefault();
    if (searchText.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchText)}`);
      setSearchVisible(false);
      setSearchText('');
    }
  };

  // Listen to scroll event to change the header background color
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 50) { // When scrolled down 50px
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navItems = ['Home', 'About Us', 'Menu', 'Blog'];
  const pagesItems = ['FAQs', 'Gallery', 'Services', 'Team'];

  const drawer = (
    <Box sx={{ width: 250, p: 2 }}>
      <Box sx={{ mb: 2 }}>
        <img src={Logo} alt="Cafeu" style={{ width: 120, height: 40 }} />
      </Box>
      <List>
        {navItems.map((text) => (
          <ListItem
            button
            key={text}
            component={Link}
            to={`/${text.replace(/\s+/g, '').toLowerCase()}`}
            onClick={handleDrawerToggle}
          >
            <ListItemText primary={text} />
          </ListItem>
        ))}
        <ListItem button onClick={handlePagesToggle}>
          <ListItemText primary="Pages" />
          {pagesOpen ? <ExpandLess /> : <ExpandMore />}
        </ListItem>
        <Collapse in={pagesOpen} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {pagesItems.map((text) => (
              <ListItem
                button
                key={text}
                sx={{ pl: 4 }}
                component={Link}
                to={`/${text.toLowerCase()}`}
                onClick={handleDrawerToggle}
              >
                <ListItemText primary={text} />
              </ListItem>
            ))}
          </List>
        </Collapse>
        <ListItem
          button
          component={Link}
          to="/contact"
          onClick={handleDrawerToggle}
        >
          <ListItemText primary="Contact" />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <AppBar
      position="fixed"
      sx={{
        width: '100%',
        backgroundColor: isScrolled ? 'white' : 'rgb(254,245,238)', // Change color on scroll
        boxShadow: isScrolled ? '0 2px 10px rgba(0,0,0,0.1)' : 'none',
        transition: 'background-color 0.3s ease', // Smooth transition
      }}
    >
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', minHeight: '64px' }}>
        {/* Logo Section */}
        <Box display="flex" alignItems="center">
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { md: 'none' }, color: 'black' }}
          >
            <MenuIcon />
          </IconButton>
          <Link to="/home">
            <img src={Logo} alt="Cafeu" style={{
              width: isScrolled ? '120px' : '140px',
              height: 'auto',
              marginRight: 10,
              transition: '0.3s'
            }} />
          </Link>
        </Box>

        {/* Desktop Links - Centered */}
        <Box display={{ xs: 'none', md: 'flex' }} alignItems="center" sx={{ justifyContent: 'center', flexGrow: 1 }}>
          {navItems.map((text) => (
            <Button
              key={text}
              sx={{
                color: 'black',
                textTransform: 'none',
                fontSize: '15px',
                fontWeight: 'bold',
                margin: '0 10px',
                '&:hover': { color: 'red' }
              }}
              component={Link}
              to={`/${text.replace(/\s+/g, '').toLowerCase()}`}
            >
              {text}
            </Button>
          ))}
          <Button
            aria-controls="pages-menu"
            aria-haspopup="true"
            onClick={handleMenuOpen}
            sx={{
              color: 'black',
              textTransform: 'none',
              fontSize: '15px',
              fontWeight: 'bold',
              margin: '0 10px',
            }}
          >
            Pages <KeyboardArrowDown sx={{ marginLeft: 0.5 }} />
          </Button>
          <Menu
            id="pages-menu"
            anchorEl={anchorEl}
            keepMounted
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            {pagesItems.map((text) => (
              <MenuItem
                key={text}
                component={Link}
                to={`/${text.toLowerCase()}`}
                onClick={handleMenuClose}
                sx={{
                  color: 'black',
                  textTransform: 'none',
                  fontSize: '15px',
                  fontWeight: 'bold',
                  '&:hover': { color: 'red' }
                }}
              >
                {text}
              </MenuItem>
            ))}
          </Menu>
          <Button
            sx={{
              color: 'black',
              textTransform: 'none',
              fontSize: '15px',
              fontWeight: 'bold',
              margin: '0 10px',
              '&:hover': { color: 'red' }
            }}
            component={Link}
            to="/contact"
          >
            Contact
          </Button>
        </Box>

        {/* Right Side: Search Icon and Contact Info */}
        <Box display="flex" alignItems="center">
          <IconButton onClick={handleSearchIconClick} sx={{ color: 'black' }}>
            <Search />
          </IconButton>

          <Box display={{ xs: 'none', sm: 'flex' }} alignItems="center" sx={{ marginLeft: 2 }}>
            <Phone sx={{ color: 'red' }} />
            <Typography variant="body1" color="textPrimary" sx={{ marginLeft: 1, fontSize: '15px', fontWeight: 'bold' }}>
              +92 320 9972456
            </Typography>
          </Box>
        </Box>

        {/* Mobile Drawer */}
        <Drawer
          anchor="left"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 250 },
          }}
        >
          {drawer}
        </Drawer>
      </Toolbar>

      {/* Search Bar - Separate line if visible */}
      {searchVisible && (
        <Box sx={{
          p: 2,
          backgroundColor: 'white',
          display: 'flex',
          justifyContent: 'center',
          boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
        }}>
          <form onSubmit={handleSearchSubmit} style={{
            display: 'flex',
            alignItems: 'center',
            width: '100%',
            maxWidth: '600px',
            gap: '8px'
          }}>
            <TextField
              variant="outlined"
              size="small"
              fullWidth
              autoFocus
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search..."
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '25px',
                }
              }}
            />
            <Button
              type="submit"
              variant="contained"
              sx={{
                borderRadius: '25px',
                backgroundColor: 'red',
                color: 'white',
                px: { xs: 2, sm: 4 },
                '&:hover': { backgroundColor: 'darkred' }
              }}
            >
              Search
            </Button>
          </form>
        </Box>
      )}
    </AppBar>
  );
};

export default Header;
