import React, { useState } from 'react';
import { 
  Container, 
  Typography, 
  Card, 
  CardContent, 
  Grid, 
  Box, 
  Avatar,
  Chip,
  Alert,
  LinearProgress,
  Button
} from '@mui/material';
import { 
  CloudRain, 
  Sun, 
  Cloud, 
  Wind,
  Droplet,
  Thermometer,
  Eye,
  Calendar,
  Sprout
} from 'lucide-react';

const Weather = () => {
  const [selectedLocation, setSelectedLocation] = useState('Kochi');

  const currentWeather = {
    location: 'Kochi, Kerala',
    temperature: 28,
    condition: 'Partly Cloudy',
    humidity: 75,
    windSpeed: 12,
    visibility: 8,
    uvIndex: 6,
    rainfall: 2.5,
    pressure: 1012
  };

  const weeklyForecast = [
    { day: 'Today', date: '15 Jan', icon: <Sun size={32} />, high: 30, low: 24, rain: 20, condition: 'Sunny' },
    { day: 'Tomorrow', date: '16 Jan', icon: <CloudRain size={32} />, high: 27, low: 22, rain: 80, condition: 'Rainy' },
    { day: 'Wed', date: '17 Jan', icon: <Cloud size={32} />, high: 29, low: 23, rain: 40, condition: 'Cloudy' },
    { day: 'Thu', date: '18 Jan', icon: <CloudRain size={32} />, high: 26, low: 21, rain: 90, condition: 'Heavy Rain' },
    { day: 'Fri', date: '19 Jan', icon: <Sun size={32} />, high: 31, low: 25, rain: 10, condition: 'Sunny' },
    { day: 'Sat', date: '20 Jan', icon: <Cloud size={32} />, high: 28, low: 23, rain: 30, condition: 'Cloudy' },
    { day: 'Sun', date: '21 Jan', icon: <Sun size={32} />, high: 30, low: 24, rain: 15, condition: 'Partly Cloudy' }
  ];

  const irrigationPlan = [
    {
      crop: 'Rice (നെൽ)',
      nextWatering: 'Tomorrow 6:00 AM',
      amount: '2-3 cm standing water',
      status: 'due',
      note: 'Good time after expected rain'
    },
    {
      crop: 'Coconut (തെങ്ങ്)',
      nextWatering: 'Day after tomorrow',
      amount: '40-50 liters per tree',
      status: 'scheduled',
      note: 'Skip if heavy rain occurs'
    },
    {
      crop: 'Pepper (കുരുമുളക്)',
      nextWatering: 'Today evening',
      amount: '10-15 liters per vine',
      status: 'urgent',
      note: 'Requires immediate attention'
    }
  ];

  const farmingAlerts = [
    {
      type: 'warning',
      title: 'Heavy Rain Alert',
      message: 'Expected heavy rainfall tomorrow. Avoid spraying pesticides and ensure proper drainage.',
      action: 'Postpone field activities'
    },
    {
      type: 'info',
      title: 'Perfect Planting Weather',
      message: 'Next 3 days ideal for sowing rice. Soil moisture will be optimal.',
      action: 'Plan sowing activities'
    },
    {
      type: 'success',
      title: 'Irrigation Savings',
      message: 'Recent rainfall has reduced irrigation needs by 60%. Save water and costs.',
      action: 'Adjust watering schedule'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'urgent': return 'error';
      case 'due': return 'warning';
      case 'scheduled': return 'info';
      default: return 'default';
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 2 }}>
      {/* Header */}
      <Box textAlign="center" mb={3}>
        <Avatar
          sx={{
            width: 64,
            height: 64,
            mx: 'auto',
            mb: 2,
            bgcolor: 'info.main'
          }}
        >
          <CloudRain size={32} />
        </Avatar>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Weather & Irrigation
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Real-time weather data for smart farming decisions
        </Typography>
      </Box>

      {/* Current Weather */}
      <Card sx={{ mb: 3, background: 'linear-gradient(135deg, #42A5F5 0%, #1976D2 100%)' }}>
        <CardContent sx={{ color: 'white' }}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Box>
              <Typography variant="h4" fontWeight="bold">
                {currentWeather.temperature}°C
              </Typography>
              <Typography variant="h6">
                {currentWeather.condition}
              </Typography>
              <Typography variant="body2">
                {currentWeather.location}
              </Typography>
            </Box>
            <Sun size={64} />
          </Box>
          
          <Grid container spacing={2}>
            <Grid item xs={4} textAlign="center">
              <Droplet size={20} />
              <Typography variant="body2">{currentWeather.humidity}%</Typography>
              <Typography variant="caption">Humidity</Typography>
            </Grid>
            <Grid item xs={4} textAlign="center">
              <Wind size={20} />
              <Typography variant="body2">{currentWeather.windSpeed} km/h</Typography>
              <Typography variant="caption">Wind</Typography>
            </Grid>
            <Grid item xs={4} textAlign="center">
              <CloudRain size={20} />
              <Typography variant="body2">{currentWeather.rainfall} mm</Typography>
              <Typography variant="caption">Rain</Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Weather Alerts */}
      <Box mb={3}>
        {farmingAlerts.map((alert, index) => (
          <Alert key={index} severity={alert.type} sx={{ mb: 1 }}>
            <Typography variant="body2" fontWeight="bold">
              {alert.title}
            </Typography>
            <Typography variant="body2">
              {alert.message}
            </Typography>
            <Typography variant="caption" display="block" sx={{ mt: 1, fontStyle: 'italic' }}>
              Action: {alert.action}
            </Typography>
          </Alert>
        ))}
      </Box>

      {/* 7-Day Forecast */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom fontWeight="bold">
            <Calendar size={20} style={{ marginRight: 8 }} />
            7-Day Forecast
          </Typography>
          
          {weeklyForecast.map((day, index) => (
            <Box key={index} py={1}>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Box display="flex" alignItems="center" flex={1}>
                  <Box width={60}>
                    <Typography variant="body2" fontWeight="bold">
                      {day.day}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {day.date}
                    </Typography>
                  </Box>
                  <Box mx={2}>
                    {day.icon}
                  </Box>
                  <Typography variant="body2" sx={{ minWidth: 80 }}>
                    {day.condition}
                  </Typography>
                </Box>
                
                <Box display="flex" alignItems="center" gap={2}>
                  <Typography variant="body2">
                    {day.high}°/{day.low}°
                  </Typography>
                  <Box display="flex" alignItems="center" minWidth={60}>
                    <Droplet size={16} color="#42A5F5" />
                    <Typography variant="body2" sx={{ ml: 0.5 }}>
                      {day.rain}%
                    </Typography>
                  </Box>
                </Box>
              </Box>
              {index < weeklyForecast.length - 1 && <Box sx={{ borderBottom: '1px solid #eee', mt: 1 }} />}
            </Box>
          ))}
        </CardContent>
      </Card>

      {/* Irrigation Planner */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom fontWeight="bold">
            <Sprout size={20} style={{ marginRight: 8 }} />
            Irrigation Planner
          </Typography>
          
          {irrigationPlan.map((plan, index) => (
            <Card key={index} variant="outlined" sx={{ mb: 2 }}>
              <CardContent sx={{ p: 2 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="body1" fontWeight="bold">
                    {plan.crop}
                  </Typography>
                  <Chip 
                    label={plan.status} 
                    color={getStatusColor(plan.status)}
                    size="small"
                    variant="outlined"
                  />
                </Box>
                
                <Typography variant="body2" gutterBottom>
                  <strong>Next watering:</strong> {plan.nextWatering}
                </Typography>
                <Typography variant="body2" gutterBottom>
                  <strong>Amount:</strong> {plan.amount}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                  Note: {plan.note}
                </Typography>
                
                {plan.status === 'urgent' && (
                  <Button 
                    variant="contained" 
                    size="small" 
                    color="warning"
                    fullWidth
                    sx={{ mt: 2 }}
                  >
                    Water Now
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      {/* Weather Details */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom fontWeight="bold">
            Detailed Weather Info
          </Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <Box display="flex" alignItems="center" mb={2}>
                <Thermometer size={20} />
                <Box ml={1}>
                  <Typography variant="body2" fontWeight="bold">
                    Feels Like
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    31°C
                  </Typography>
                </Box>
              </Box>
            </Grid>
            
            <Grid item xs={6}>
              <Box display="flex" alignItems="center" mb={2}>
                <Eye size={20} />
                <Box ml={1}>
                  <Typography variant="body2" fontWeight="bold">
                    Visibility
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {currentWeather.visibility} km
                  </Typography>
                </Box>
              </Box>
            </Grid>
            
            <Grid item xs={6}>
              <Box display="flex" alignItems="center">
                <Sun size={20} />
                <Box ml={1}>
                  <Typography variant="body2" fontWeight="bold">
                    UV Index
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {currentWeather.uvIndex} (High)
                  </Typography>
                </Box>
              </Box>
            </Grid>
            
            <Grid item xs={6}>
              <Box display="flex" alignItems="center">
                <Cloud size={20} />
                <Box ml={1}>
                  <Typography variant="body2" fontWeight="bold">
                    Pressure
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {currentWeather.pressure} hPa
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Weather;