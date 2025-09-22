import React, { useState } from 'react';
import { 
  Container, 
  Typography, 
  Card, 
  CardContent, 
  Button, 
  Box, 
  Grid,
  Chip,
  Avatar,
  LinearProgress,
  Alert
} from '@mui/material';
import { 
  Camera, 
  Upload, 
  CheckCircle, 
  AlertTriangle, 
  Info,
  Calendar,
  Leaf
} from 'lucide-react';

const CropHealth = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setIsAnalyzing(true);
      // Simulate API call
      setTimeout(() => {
        setIsAnalyzing(false);
      }, 3000);
    }
  };

  const healthHistory = [
    {
      date: '2024-01-15',
      crop: 'Rice (നെൽ)',
      diagnosis: 'Healthy',
      confidence: 95,
      status: 'success',
      treatment: 'Continue current care'
    },
    {
      date: '2024-01-12',
      crop: 'Coconut (തെങ്ങ്)',
      diagnosis: 'Leaf Spot Disease',
      confidence: 87,
      status: 'warning',
      treatment: 'Apply copper fungicide'
    },
    {
      date: '2024-01-08',
      crop: 'Pepper (കുരുമുളക്)',
      diagnosis: 'Nutrient Deficiency',
      confidence: 82,
      status: 'info',
      treatment: 'Apply nitrogen fertilizer'
    },
  ];

  const treatmentSuggestions = [
    {
      title: 'Organic Fertilizer',
      description: 'Apply compost every 2 weeks',
      priority: 'high'
    },
    {
      title: 'Watering Schedule',
      description: 'Water early morning, 3 times a week',
      priority: 'medium'
    },
    {
      title: 'Pest Control',
      description: 'Use neem oil spray weekly',
      priority: 'low'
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
          <Camera size={32} />
        </Avatar>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Crop Health Check
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Upload crop images for AI-powered disease detection
        </Typography>
      </Box>

      {/* Upload Section */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom fontWeight="bold">
            Upload Crop Image
          </Typography>
          
          <Box
            sx={{
              border: '2px dashed #ccc',
              borderRadius: 2,
              p: 4,
              textAlign: 'center',
              cursor: 'pointer',
              '&:hover': { borderColor: 'primary.main' },
              mb: 2
            }}
            component="label"
          >
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
            />
            <Upload size={48} color="#ccc" />
            <Typography variant="body1" sx={{ mt: 2 }}>
              Click to upload or drag image here
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Supports JPG, PNG files up to 10MB
            </Typography>
          </Box>

          {selectedFile && (
            <Alert severity="info" sx={{ mb: 2 }}>
              <strong>File selected:</strong> {selectedFile.name}
            </Alert>
          )}

          {isAnalyzing && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" gutterBottom>
                Analyzing image with AI...
              </Typography>
              <LinearProgress />
            </Box>
          )}

          <Button
            fullWidth
            variant="contained"
            size="large"
            disabled={!selectedFile || isAnalyzing}
            startIcon={<Leaf />}
          >
            {isAnalyzing ? 'Analyzing...' : 'Start Analysis'}
          </Button>
        </CardContent>
      </Card>

      {/* Analysis Results */}
      {selectedFile && !isAnalyzing && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Analysis Results
            </Typography>
            
            <Box display="flex" alignItems="center" mb={2}>
              <CheckCircle size={24} color="#4CAF50" />
              <Box ml={2}>
                <Typography variant="body1" fontWeight="bold">
                  Healthy Crop Detected
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Confidence: 95%
                </Typography>
              </Box>
            </Box>

            <Alert severity="success">
              Your crop appears to be in good health! Continue with current care practices.
            </Alert>
          </CardContent>
        </Card>
      )}

      {/* Treatment Suggestions */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom fontWeight="bold">
            Treatment Suggestions
          </Typography>
          {treatmentSuggestions.map((treatment, index) => (
            <Box key={index} display="flex" justifyContent="space-between" alignItems="center" py={1}>
              <Box>
                <Typography variant="body1" fontWeight="bold">
                  {treatment.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {treatment.description}
                </Typography>
              </Box>
              <Chip 
                label={treatment.priority} 
                color={treatment.priority === 'high' ? 'error' : treatment.priority === 'medium' ? 'warning' : 'default'}
                size="small"
                variant="outlined"
              />
            </Box>
          ))}
        </CardContent>
      </Card>

      {/* Health Progress Timeline */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom fontWeight="bold">
            <Calendar size={20} style={{ marginRight: 8 }} />
            Health History
          </Typography>
          {healthHistory.map((record, index) => (
            <Box key={index} py={2}>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                <Box>
                  <Typography variant="body1" fontWeight="bold">
                    {record.crop}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {new Date(record.date).toLocaleDateString()}
                  </Typography>
                </Box>
                <Box textAlign="right">
                  <Chip 
                    label={record.diagnosis}
                    color={record.status}
                    size="small"
                    variant="outlined"
                  />
                  <Typography variant="caption" display="block" color="text.secondary">
                    {record.confidence}% confidence
                  </Typography>
                </Box>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Treatment: {record.treatment}
              </Typography>
            </Box>
          ))}
        </CardContent>
      </Card>
    </Container>
  );
};

export default CropHealth;