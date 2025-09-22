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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Tabs,
  Tab,
  Alert
} from '@mui/material';
import { TrendingUp, TrendingDown, Minus, IndianRupee, Award, FileText, Shield, RefreshCw as Refresh } from 'lucide-react';

const Market = () => {
  const [activeTab, setActiveTab] = useState(0);

  const marketPrices = [
    {
      crop: 'Rice (നെൽ)',
      currentPrice: 28,
      previousPrice: 25,
      unit: 'per kg',
      trend: 'up',
      change: '+12%',
      market: 'Kochi Mandi',
      quality: 'Grade A'
    },
    {
      crop: 'Coconut (തെങ്ങ്)',
      currentPrice: 32,
      previousPrice: 30,
      unit: 'per nut',
      trend: 'up',
      change: '+6.7%',
      market: 'Ernakulam',
      quality: 'Premium'
    },
    {
      crop: 'Black Pepper (കുരുമുളക്)',
      currentPrice: 420,
      previousPrice: 450,
      unit: 'per kg',
      trend: 'down',
      change: '-6.7%',
      market: 'Idukki',
      quality: 'Export'
    },
    {
      crop: 'Cardamom (ഏലം)',
      currentPrice: 1800,
      previousPrice: 1750,
      unit: 'per kg',
      trend: 'up',
      change: '+2.9%',
      market: 'Kumily',
      quality: 'Premium'
    },
    {
      crop: 'Banana (ബനാന)',
      currentPrice: 45,
      previousPrice: 45,
      unit: 'per dozen',
      trend: 'stable',
      change: '0%',
      market: 'Thrissur',
      quality: 'Grade B'
    }
  ];

  const govtSchemes = [
    {
      title: 'PM-KISAN Scheme',
      description: 'Direct income support of ₹6,000 per year',
      benefit: '₹2,000 per installment',
      eligibility: 'Small & marginal farmers',
      status: 'Active'
    },
    {
      title: 'Crop Insurance (PMFBY)',
      description: 'Protection against crop loss due to natural disasters',
      benefit: 'Up to 90% coverage',
      eligibility: 'All farmers',
      status: 'Open'
    },
    {
      title: 'Kerala Farmers Debt Relief',
      description: 'Loan waiver for farmers in distress',
      benefit: 'Up to ₹2 lakh waiver',
      eligibility: 'Debt-ridden farmers',
      status: 'Processing'
    },
    {
      title: 'Organic Farming Subsidy',
      description: 'Support for organic certification and practices',
      benefit: '50% subsidy',
      eligibility: 'Organic farmers',
      status: 'Active'
    }
  ];

  const insuranceOptions = [
    {
      provider: 'National Insurance Co.',
      cropsCovered: 'Rice, Coconut, Pepper',
      premium: '2-5% of sum insured',
      coverage: 'Up to ₹5 lakh per hectare',
      features: ['Weather protection', 'Pest coverage', 'Fire protection']
    },
    {
      provider: 'Agricultural Insurance Co.',
      cropsCovered: 'All major crops',
      premium: '1.5-3.5% of sum insured',
      coverage: 'Up to ₹7.5 lakh per hectare',
      features: ['Natural disasters', 'Post-harvest losses', 'Prevented sowing']
    }
  ];

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return <TrendingUp size={16} color="#4CAF50" />;
      case 'down': return <TrendingDown size={16} color="#F44336" />;
      default: return <Minus size={16} color="#666" />;
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up': return 'success';
      case 'down': return 'error';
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
            bgcolor: 'success.main'
          }}
        >
          <TrendingUp size={32} />
        </Avatar>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Market & Government Info
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Live prices, schemes, and insurance information
        </Typography>
      </Box>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs 
          value={activeTab} 
          onChange={(e, newValue) => setActiveTab(newValue)}
          variant="fullWidth"
        >
          <Tab label="Market Prices" />
          <Tab label="Gov Schemes" />
          <Tab label="Insurance" />
        </Tabs>
      </Box>

      {/* Market Prices Tab */}
      {activeTab === 0 && (
        <Box>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="h6" fontWeight="bold">
              Live Market Prices
            </Typography>
            <Button startIcon={<Refresh size={16} />} size="small">
              Refresh
            </Button>
          </Box>

          <Alert severity="info" sx={{ mb: 3 }}>
            Prices updated every 6 hours. Actual rates may vary by location and quality.
          </Alert>

          {marketPrices.map((item, index) => (
            <Card key={index} sx={{ mb: 2 }}>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="h6" fontWeight="bold">
                    {item.crop}
                  </Typography>
                  <Chip 
                    icon={getTrendIcon(item.trend)}
                    label={item.change}
                    color={getTrendColor(item.trend)}
                    size="small"
                    variant="outlined"
                  />
                </Box>
                
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Box display="flex" alignItems="center" mb={1}>
                      <IndianRupee size={16} />
                      <Typography variant="h6" fontWeight="bold" sx={{ ml: 0.5 }}>
                        ₹{item.currentPrice}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                        {item.unit}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      Previous: ₹{item.previousPrice}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" textAlign="right">
                      <strong>Market:</strong> {item.market}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" textAlign="right">
                      Quality: {item.quality}
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {/* Government Schemes Tab */}
      {activeTab === 1 && (
        <Box>
          <Typography variant="h6" gutterBottom fontWeight="bold">
            Available Government Schemes
          </Typography>
          
          {govtSchemes.map((scheme, index) => (
            <Card key={index} sx={{ mb: 2 }}>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                  <Box display="flex" alignItems="center">
                    <Award size={20} color="#FF8F00" />
                    <Typography variant="h6" fontWeight="bold" sx={{ ml: 1 }}>
                      {scheme.title}
                    </Typography>
                  </Box>
                  <Chip 
                    label={scheme.status} 
                    color={scheme.status === 'Active' ? 'success' : scheme.status === 'Open' ? 'info' : 'warning'}
                    size="small"
                  />
                </Box>
                
                <Typography variant="body2" color="text.secondary" paragraph>
                  {scheme.description}
                </Typography>
                
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="body2">
                      <strong>Benefit:</strong> {scheme.benefit}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2">
                      <strong>Eligible:</strong> {scheme.eligibility}
                    </Typography>
                  </Grid>
                </Grid>
                
                <Button 
                  variant="outlined" 
                  size="small" 
                  startIcon={<FileText size={16} />}
                  sx={{ mt: 2 }}
                  fullWidth
                >
                  Apply Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {/* Insurance Tab */}
      {activeTab === 2 && (
        <Box>
          <Typography variant="h6" gutterBottom fontWeight="bold">
            Crop Insurance Options
          </Typography>
          
          <Alert severity="warning" sx={{ mb: 3 }}>
            Insure your crops before the sowing season. Claims must be reported within 72 hours.
          </Alert>

          {insuranceOptions.map((insurance, index) => (
            <Card key={index} sx={{ mb: 3 }}>
              <CardContent>
                <Box display="flex" alignItems="center" mb={2}>
                  <Shield size={24} color="#2E7D32" />
                  <Typography variant="h6" fontWeight="bold" sx={{ ml: 1 }}>
                    {insurance.provider}
                  </Typography>
                </Box>
                
                <Grid container spacing={2} sx={{ mb: 2 }}>
                  <Grid item xs={6}>
                    <Typography variant="body2">
                      <strong>Crops:</strong> {insurance.cropsCovered}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Premium:</strong> {insurance.premium}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2">
                      <strong>Coverage:</strong> {insurance.coverage}
                    </Typography>
                  </Grid>
                </Grid>

                <Typography variant="body2" gutterBottom>
                  <strong>Features:</strong>
                </Typography>
                <Box display="flex" flexWrap="wrap" gap={1} mb={2}>
                  {insurance.features.map((feature, featureIndex) => (
                    <Chip 
                      key={featureIndex}
                      label={feature} 
                      size="small" 
                      variant="outlined"
                    />
                  ))}
                </Box>

                <Button 
                  variant="contained" 
                  color="primary"
                  size="small"
                  fullWidth
                >
                  Get Quote
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Container>
  );
};

export default Market;