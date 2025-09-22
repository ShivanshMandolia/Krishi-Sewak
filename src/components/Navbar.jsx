import React from 'react';
import { BottomNavigation, BottomNavigationAction, Paper } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Home, 
  User, 
  Camera, 
  Sprout, 
  MessageCircle, 
  TrendingUp, 
  CloudRain, 
  Users 
} from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const getNavValue = () => {
    switch (location.pathname) {
      case '/': return 0;
      case '/profile': return 1;
      case '/crop-health': return 2;
      case '/recommendations': return 3;
      case '/chatbot': return 4;
      case '/market': return 5;
      case '/weather': return 6;
      case '/community': return 7;
      default: return 0;
    }
  };

  const handleNavigation = (event, newValue) => {
    const routes = ['/', '/profile', '/crop-health', '/recommendations', '/chatbot', '/market', '/weather', '/community'];
    navigate(routes[newValue]);
  };

  return (
    <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 1000 }} elevation={8}>
      <BottomNavigation
        value={getNavValue()}
        onChange={handleNavigation}
        showLabels
        sx={{
          '& .MuiBottomNavigationAction-root': {
            minWidth: 'auto',
            padding: '8px 4px',
          },
          '& .MuiBottomNavigationAction-label': {
            fontSize: '0.65rem',
          }
        }}
      >
        <BottomNavigationAction 
          label="Home" 
          icon={<Home size={20} />} 
        />
        <BottomNavigationAction 
          label="Profile" 
          icon={<User size={20} />} 
        />
        <BottomNavigationAction 
          label="Health" 
          icon={<Camera size={20} />} 
        />
        <BottomNavigationAction 
          label="Crops" 
          icon={<Sprout size={20} />} 
        />
        <BottomNavigationAction 
          label="AI Chat" 
          icon={<MessageCircle size={20} />} 
        />
        <BottomNavigationAction 
          label="Market" 
          icon={<TrendingUp size={20} />} 
        />
        <BottomNavigationAction 
          label="Weather" 
          icon={<CloudRain size={20} />} 
        />
        <BottomNavigationAction 
          label="Community" 
          icon={<Users size={20} />} 
        />
      </BottomNavigation>
    </Paper>
  );
};

export default Navbar;