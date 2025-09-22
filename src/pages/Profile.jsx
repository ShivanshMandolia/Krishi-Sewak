import React, { useState } from 'react';
import { 
  Container, 
  Typography, 
  Card, 
  CardContent, 
  TextField, 
  Button, 
  Grid, 
  Box, 
  Avatar,
  Switch,
  FormControlLabel,
  Divider,
  Chip,
  MenuItem
} from '@mui/material';
import { User, MapPin, Phone, Home, Sprout, Settings } from 'lucide-react';

const Profile = () => {
  const [profile, setProfile] = useState({
    name: 'Ravi Krishnan',
    phone: '+91 98765 43210',
    location: 'Kochi, Kerala',
    landSize: '4',
    soilType: 'Alluvial',
    language: 'english',
    voiceEnabled: true,
    offlineMode: false
  });

  const handleInputChange = (field, value) => {
    setProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const croppingHistory = [
    { season: 'Kharif 2023', crop: 'Rice (നെൽ)', yield: '3.2 tons', profit: '₹45,000' },
    { season: 'Rabi 2023', crop: 'Vegetables', yield: '2.5 tons', profit: '₹38,000' },
    { season: 'Zaid 2023', crop: 'Pepper', yield: '800 kg', profit: '₹52,000' },
  ];

  const soilTypes = [
    'Alluvial', 'Red Laterite', 'Black Cotton', 'Sandy Loam', 'Clay', 'Coastal Sandy'
  ];

  return (
    <Container maxWidth="sm" sx={{ py: 2 }}>
      {/* Profile Header */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ textAlign: 'center' }}>
          <Avatar
            sx={{
              width: 80,
              height: 80,
              mx: 'auto',
              mb: 2,
              bgcolor: 'primary.main',
              fontSize: '2rem'
            }}
          >
            <User size={32} />
          </Avatar>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Farmer Profile
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage your farming information
          </Typography>
        </CardContent>
      </Card>

      {/* Personal Information */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom fontWeight="bold">
            Personal Information
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Full Name"
                value={profile.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                InputProps={{
                  startAdornment: <User size={20} style={{ marginRight: 8 }} />
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Phone Number"
                value={profile.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                InputProps={{
                  startAdornment: <Phone size={20} style={{ marginRight: 8 }} />
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Location"
                value={profile.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                InputProps={{
                  startAdornment: <MapPin size={20} style={{ marginRight: 8 }} />
                }}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Farm Information */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom fontWeight="bold">
            Farm Information
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Land Size (acres)"
                type="number"
                value={profile.landSize}
                onChange={(e) => handleInputChange('landSize', e.target.value)}
                InputProps={{
                  startAdornment: <Home size={20} style={{ marginRight: 8 }} />
                }}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                select
                fullWidth
                label="Soil Type"
                value={profile.soilType}
                onChange={(e) => handleInputChange('soilType', e.target.value)}
                InputProps={{
                  startAdornment: <Sprout size={20} style={{ marginRight: 8 }} />
                }}
              >
                {soilTypes.map((soil) => (
                  <MenuItem key={soil} value={soil}>
                    {soil}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Cropping History */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom fontWeight="bold">
            Cropping History
          </Typography>
          {croppingHistory.map((record, index) => (
            <Box key={index}>
              <Box display="flex" justifyContent="space-between" alignItems="center" py={1}>
                <Box>
                  <Typography variant="body1" fontWeight="bold">
                    {record.season}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {record.crop}
                  </Typography>
                </Box>
                <Box textAlign="right">
                  <Chip label={record.yield} size="small" color="primary" variant="outlined" />
                  <Typography variant="body2" color="success.main" fontWeight="bold">
                    {record.profit}
                  </Typography>
                </Box>
              </Box>
              {index < croppingHistory.length - 1 && <Divider />}
            </Box>
          ))}
        </CardContent>
      </Card>

      {/* Settings */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom fontWeight="bold">
            <Settings size={20} style={{ marginRight: 8 }} />
            Settings
          </Typography>
          
          <TextField
            select
            fullWidth
            label="Preferred Language"
            value={profile.language}
            onChange={(e) => handleInputChange('language', e.target.value)}
            sx={{ mb: 2 }}
          >
            <MenuItem value="english">English</MenuItem>
            <MenuItem value="malayalam">Malayalam (മലയാളം)</MenuItem>
          </TextField>

          <FormControlLabel
            control={
              <Switch
                checked={profile.voiceEnabled}
                onChange={(e) => handleInputChange('voiceEnabled', e.target.checked)}
              />
            }
            label="Voice Support (Coming Soon)"
            sx={{ mb: 1 }}
          />
          
          <FormControlLabel
            control={
              <Switch
                checked={profile.offlineMode}
                onChange={(e) => handleInputChange('offlineMode', e.target.checked)}
              />
            }
            label="Offline Mode"
          />
        </CardContent>
      </Card>

      {/* Save Button */}
      <Button
        fullWidth
        variant="contained"
        size="large"
        sx={{ mb: 2 }}
        onClick={() => alert('Profile saved successfully!')}
      >
        Save Profile
      </Button>
    </Container>
  );
};

export default Profile;