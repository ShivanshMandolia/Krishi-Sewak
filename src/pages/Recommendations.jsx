import React, { useState } from 'react';
import { 
  Container, 
  Typography, 
  Card, 
  CardContent, 
  Grid, 
  Box, 
  Chip,
  Avatar,
  Button,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider
} from '@mui/material';
import { 
  Sprout, 
  TrendingUp, 
  Droplet, 
  Leaf,
  Sun,
  Clock,
  DollarSign,
  CheckCircle
} from 'lucide-react';

const Recommendations = () => {
  const [activeTab, setActiveTab] = useState(0);

  const recommendedCrops = [
    {
      name: 'Rice (നെൽ)',
      season: 'Kharif',
      profitability: 'High',
      yield: '3.5-4 tons/acre',
      investment: '₹25,000/acre',
      profit: '₹45,000/acre',
      duration: '120 days',
      suitability: 95
    },
    {
      name: 'Coconut (തെങ്ങ്)',
      season: 'Perennial',
      profitability: 'Very High',
      yield: '80-100 nuts/tree',
      investment: '₹15,000/tree',
      profit: '₹8,000/tree/year',
      duration: 'Long term',
      suitability: 88
    },
    {
      name: 'Black Pepper (കുരുമുളക്)',
      season: 'All year',
      profitability: 'High',
      yield: '2-3 kg/vine',
      investment: '₹200/vine',
      profit: '₹1,200/vine/year',
      duration: '3 years to mature',
      suitability: 92
    }
  ];

  const bestPractices = [
    {
      category: 'Soil Preparation',
      practices: [
        'Test soil pH - ideal range 6.0-7.0',
        'Add organic compost 2 weeks before sowing',
        'Ensure proper drainage system',
        'Deep plowing for better aeration'
      ]
    },
    {
      category: 'Irrigation',
      practices: [
        'Water early morning (6-8 AM)',
        'Avoid over-watering during monsoon',
        'Use drip irrigation for water conservation',
        'Monitor soil moisture regularly'
      ]
    },
    {
      category: 'Fertilization',
      practices: [
        'Apply NPK as per soil test results',
        'Use organic manure every 3 months',
        'Micronutrient spray during growth phase',
        'Avoid chemical fertilizers near harvest'
      ]
    }
  ];

  const fertilizerGuide = [
    {
      stage: 'Land Preparation',
      fertilizer: 'Organic Compost',
      quantity: '5-7 tons/acre',
      timing: '15 days before sowing',
      cost: '₹2,500/acre'
    },
    {
      stage: 'Sowing',
      fertilizer: 'NPK (10:26:26)',
      quantity: '50 kg/acre',
      timing: 'At the time of sowing',
      cost: '₹1,200/acre'
    },
    {
      stage: 'Vegetative Growth',
      fertilizer: 'Urea',
      quantity: '25 kg/acre',
      timing: '20-25 days after sowing',
      cost: '₹400/acre'
    },
    {
      stage: 'Flowering',
      fertilizer: 'Potash',
      quantity: '20 kg/acre',
      timing: '45-50 days after sowing',
      cost: '₹600/acre'
    }
  ];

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
            bgcolor: 'primary.main'
          }}
        >
          <Sprout size={32} />
        </Avatar>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Crop Recommendations
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Personalized suggestions for your farm in Kerala
        </Typography>
      </Box>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs 
          value={activeTab} 
          onChange={(e, newValue) => setActiveTab(newValue)}
          variant="fullWidth"
        >
          <Tab label="Crops" />
          <Tab label="Practices" />
          <Tab label="Fertilizer" />
        </Tabs>
      </Box>

      {/* Tab Content */}
      {activeTab === 0 && (
        <Box>
          <Typography variant="h6" gutterBottom fontWeight="bold">
            Recommended for Your Farm
          </Typography>
          {recommendedCrops.map((crop, index) => (
            <Card key={index} sx={{ mb: 2 }}>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                  <Typography variant="h6" fontWeight="bold">
                    {crop.name}
                  </Typography>
                  <Chip 
                    label={`${crop.suitability}% match`} 
                    color="primary" 
                    size="small"
                  />
                </Box>
                
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Box display="flex" alignItems="center" mb={1}>
                      <TrendingUp size={16} color="#666" />
                      <Typography variant="body2" sx={{ ml: 1 }}>
                        <strong>Yield:</strong> {crop.yield}
                      </Typography>
                    </Box>
                    <Box display="flex" alignItems="center" mb={1}>
                      <DollarSign size={16} color="#666" />
                      <Typography variant="body2" sx={{ ml: 1 }}>
                        <strong>Investment:</strong> {crop.investment}
                      </Typography>
                    </Box>
                    <Box display="flex" alignItems="center">
                      <Clock size={16} color="#666" />
                      <Typography variant="body2" sx={{ ml: 1 }}>
                        <strong>Duration:</strong> {crop.duration}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box textAlign="right">
                      <Chip 
                        label={crop.profitability} 
                        color="success" 
                        variant="outlined" 
                        size="small"
                        sx={{ mb: 1 }}
                      />
                      <Typography variant="h6" color="success.main" fontWeight="bold">
                        {crop.profit}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Expected profit
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {activeTab === 1 && (
        <Box>
          <Typography variant="h6" gutterBottom fontWeight="bold">
            Best Farming Practices
          </Typography>
          {bestPractices.map((section, index) => (
            <Card key={index} sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom fontWeight="bold" color="primary">
                  {section.category}
                </Typography>
                <List dense>
                  {section.practices.map((practice, practiceIndex) => (
                    <ListItem key={practiceIndex} sx={{ px: 0 }}>
                      <ListItemIcon>
                        <CheckCircle size={16} color="#4CAF50" />
                      </ListItemIcon>
                      <ListItemText 
                        primary={practice}
                        primaryTypographyProps={{ variant: 'body2' }}
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {activeTab === 2 && (
        <Box>
          <Typography variant="h6" gutterBottom fontWeight="bold">
            Fertilizer & Irrigation Guide
          </Typography>
          {fertilizerGuide.map((guide, index) => (
            <Card key={index} sx={{ mb: 2 }}>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="h6" fontWeight="bold" color="primary">
                    {guide.stage}
                  </Typography>
                  <Chip label={guide.cost} color="secondary" size="small" />
                </Box>
                
                <Grid container spacing={2}>
                  <Grid item xs={8}>
                    <Typography variant="body2" fontWeight="bold">
                      {guide.fertilizer}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Quantity: {guide.quantity}
                    </Typography>
                  </Grid>
                  <Grid item xs={4}>
                    <Box display="flex" alignItems="center">
                      <Clock size={16} color="#666" />
                      <Typography variant="caption" sx={{ ml: 1 }}>
                        {guide.timing}
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          ))}
          
          <Card sx={{ mt: 3, bgcolor: 'primary.light', color: 'primary.contrastText' }}>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Droplet size={24} />
                <Box ml={2}>
                  <Typography variant="h6" fontWeight="bold">
                    Irrigation Schedule
                  </Typography>
                  <Typography variant="body2">
                    Water 2-3 times per week, early morning preferred. 
                    Adjust based on rainfall and soil moisture.
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Box>
      )}
    </Container>
  );
};

export default Recommendations;