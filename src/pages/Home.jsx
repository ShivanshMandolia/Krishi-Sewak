import React from 'react';
import { 
  Container, 
  Typography, 
  Card, 
  CardContent, 
  Grid, 
  Box, 
  Chip,
  Alert,
  Button,
  Avatar,
  IconButton
} from '@mui/material';
import { Camera, MessageCircle, TrendingUp, Cloud, Sun, CloudRain, Bell, Settings, Languages as Language } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const quickActions = [
    { 
      title: 'Upload Crop Image', 
      subtitle: 'Check crop health',
      icon: <Camera size={32} />, 
      path: '/crop-health',
      color: 'primary'
    },
    { 
      title: 'AI Assistant', 
      subtitle: 'Ask farming questions',
      icon: <MessageCircle size={32} />, 
      path: '/chatbot',
      color: 'secondary'
    },
    { 
      title: 'Market Prices', 
      subtitle: 'Current rates',
      icon: <TrendingUp size={32} />, 
      path: '/market',
      color: 'success'
    },
  ];

  const cropStatus = [
    { name: 'Rice (നെൽ)', status: 'Healthy', area: '2 acres', color: 'success' },
    { name: 'Coconut (തെങ്ങ്)', status: 'Needs Water', area: '1.5 acres', color: 'warning' },
    { name: 'Pepper (കുരുമുളക്)', status: 'Good', area: '0.5 acres', color: 'info' },
  ];

  return (
    <Container maxWidth="sm" sx={{ py: 2 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Box>
          <Typography variant="h5" fontWeight="bold" color="primary">
            Namaste, Ravi! 🌾
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Welcome to your farm dashboard
          </Typography>
        </Box>
        <Box>
          <IconButton size="small" sx={{ mr: 1 }}>
            <Language />
          </IconButton>
          <IconButton size="small">
            <Bell />
          </IconButton>
        </Box>
      </Box>

      {/* Weather Card */}
      <Card sx={{ mb: 3, background: 'linear-gradient(135deg, #81C784 0%, #4CAF50 100%)' }}>
        <CardContent sx={{ color: 'white' }}>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Box>
              <Typography variant="h6">Today's Weather</Typography>
              <Typography variant="h4" fontWeight="bold">28°C</Typography>
              <Typography variant="body2">Partly Cloudy</Typography>
              <Typography variant="caption">Kochi, Kerala</Typography>
            </Box>
            <Box textAlign="center">
              <Sun size={48} />
              <Typography variant="caption" display="block">
                Rain: 20%
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Alerts */}
      <Alert severity="info" sx={{ mb: 3 }}>
        <strong>Weather Alert:</strong> Light rain expected tomorrow. Good for rice irrigation.
      </Alert>

      {/* Quick Actions */}
      <Typography variant="h6" gutterBottom fontWeight="bold">
        Quick Actions
      </Typography>
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {quickActions.map((action, index) => (
          <Grid item xs={4} key={index}>
            <Card 
              sx={{ 
                textAlign: 'center', 
                cursor: 'pointer',
                '&:hover': { transform: 'scale(1.02)' },
                transition: 'transform 0.2s'
              }}
              onClick={() => navigate(action.path)}
            >
              <CardContent sx={{ p: 2 }}>
                <Avatar 
                  sx={{ 
                    bgcolor: `${action.color}.light`, 
                    mx: 'auto', 
                    mb: 1,
                    width: 56,
                    height: 56
                  }}
                >
                  {action.icon}
                </Avatar>
                <Typography variant="body2" fontWeight="bold">
                  {action.title}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {action.subtitle}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Crop Status */}
      <Typography variant="h6" gutterBottom fontWeight="bold">
        Your Crops Status
      </Typography>
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {cropStatus.map((crop, index) => (
          <Grid item xs={12} key={index}>
            <Card>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="body1" fontWeight="bold">
                      {crop.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Area: {crop.area}
                    </Typography>
                  </Box>
                  <Chip 
                    label={crop.status} 
                    color={crop.color} 
                    variant="outlined"
                    size="small"
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Weekly Forecast */}
      <Card>
        <CardContent>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="h6" fontWeight="bold">
              7-Day Forecast
            </Typography>
            <Button 
              size="small" 
              onClick={() => navigate('/weather')}
              endIcon={<CloudRain size={16} />}
            >
              View Details
            </Button>
          </Box>
          <Grid container spacing={1}>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
              <Grid item xs={12/7} key={index} textAlign="center">
                <Typography variant="caption" display="block">
                  {day}
                </Typography>
                <Box my={1}>
                  {index % 2 === 0 ? <Sun size={20} /> : <Cloud size={20} />}
                </Box>
                <Typography variant="caption">
                  {28 + index}°
                </Typography>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Home;