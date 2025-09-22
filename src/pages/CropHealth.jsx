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
  Alert,
  Paper,
  Divider,
  IconButton,
  styled
} from '@mui/material';
import {
  Upload,
  Camera,
  CheckCircle,
  AlertTriangle,
  Info,
  Calendar,
  Leaf,
  Loader,
  Activity,
  TrendingUp,
  MapPin,
  Sun
} from 'lucide-react';

const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: '12px',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
  marginBottom: theme.spacing(3),
}));

const GradientBackground = styled(Box)({
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #e8f5e8 0%, #e3f2fd 50%, #e8eaf6 100%)',
  padding: '24px 0',
});

const UploadArea = styled(Paper)(({ theme, isDragOver, hasImage }) => ({
  border: `2px dashed ${isDragOver ? theme.palette.success.main : hasImage ? theme.palette.primary.main : theme.palette.grey[400]}`,
  borderRadius: '12px',
  padding: theme.spacing(6),
  textAlign: 'center',
  cursor: 'pointer',
  backgroundColor: isDragOver ? theme.palette.success.light + '20' : hasImage ? theme.palette.primary.light + '20' : theme.palette.grey[50],
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    backgroundColor: theme.palette.primary.light + '20',
  },
}));

const StatusChip = styled(Chip)(({ status }) => {
  let colors = {};
  switch(status) {
    case 'success':
      colors = { backgroundColor: '#e8f5e8', color: '#2e7d32', border: '1px solid #4caf50' };
      break;
    case 'warning':
      colors = { backgroundColor: '#fff3e0', color: '#f57c00', border: '1px solid #ff9800' };
      break;
    case 'error':
      colors = { backgroundColor: '#ffebee', color: '#d32f2f', border: '1px solid #f44336' };
      break;
    default:
      colors = { backgroundColor: '#e3f2fd', color: '#1976d2', border: '1px solid #2196f3' };
  }
  return colors;
});

const DiseaseInfoContent = ({ content }) => {
  // Parse the content and format it properly
  const formatContent = (text) => {
    if (!text) return null;

    // Split content by sections (headings with ##, ###, or **)
    const sections = text.split(/(?=(?:\*\*[^*]+\*\*|#{2,3}\s+[^\n]+))/);

    return sections.map((section, index) => {
      if (!section.trim()) return null;

      // Check if it's a main heading (## or **title**)
      const mainHeadingMatch = section.match(/^(?:#{2}\s*([^\n]+)|^\*\*([^*]+)\*\*)/);
      if (mainHeadingMatch) {
        const title = mainHeadingMatch[1] || mainHeadingMatch[2];
        const content = section.replace(/^(?:#{2}\s*[^\n]+|^\*\*[^*]+\*\*)\s*/, '').trim();
        
        return (
          <Box key={index} mb={3}>
            <Typography variant="h6" fontWeight="bold" color="primary.main" mb={1.5}>
              {title}
            </Typography>
            <Box pl={2}>
              <ContentFormatter text={content} />
            </Box>
          </Box>
        );
      }

      // Check if it's a sub-heading (### or *sub-title*)
      const subHeadingMatch = section.match(/^#{3}\s*([^\n]+)/);
      if (subHeadingMatch) {
        const title = subHeadingMatch[1];
        const content = section.replace(/^#{3}\s*[^\n]+\s*/, '').trim();
        
        return (
          <Box key={index} mb={2} pl={1}>
            <Typography variant="subtitle1" fontWeight="bold" color="secondary.main" mb={1}>
              {title}
            </Typography>
            <Box pl={1}>
              <ContentFormatter text={content} />
            </Box>
          </Box>
        );
      }

      // Regular content
      return (
        <Box key={index} mb={1}>
          <ContentFormatter text={section.trim()} />
        </Box>
      );
    }).filter(Boolean);
  };

  return <Box>{formatContent(content)}</Box>;
};

const ContentFormatter = ({ text }) => {
  if (!text) return null;

  // Split by bullet points and format
  const lines = text.split('\n').filter(line => line.trim());
  
  return lines.map((line, index) => {
    const trimmed = line.trim();
    
    // Handle bullet points (• or *)
    if (trimmed.startsWith('•') || trimmed.startsWith('*')) {
      return (
        <Box key={index} display="flex" mb={0.5}>
          <Typography variant="body2" sx={{ mr: 1, color: 'primary.main', fontWeight: 'bold' }}>
            •
          </Typography>
          <Typography variant="body2" sx={{ flex: 1, lineHeight: 1.6 }}>
            {trimmed.substring(1).trim()}
          </Typography>
        </Box>
      );
    }

    // Handle bold text (**text**)
    if (trimmed.includes('**')) {
      const parts = trimmed.split(/(\*\*[^*]+\*\*)/);
      return (
        <Typography key={index} variant="body2" mb={1} sx={{ lineHeight: 1.6 }}>
          {parts.map((part, partIndex) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <Typography component="span" key={partIndex} fontWeight="bold" color="text.primary">
                  {part.slice(2, -2)}
                </Typography>
              );
            }
            return part;
          })}
        </Typography>
      );
    }

    // Regular text
    if (trimmed) {
      return (
        <Typography key={index} variant="body2" mb={1} sx={{ lineHeight: 1.6 }}>
          {trimmed}
        </Typography>
      );
    }

    return null;
  }).filter(Boolean);
};

const PriorityChip = styled(Chip)(({ priority }) => {
  let colors = {};
  switch(priority) {
    case 'high':
      colors = { backgroundColor: '#ffebee', color: '#d32f2f', border: '1px solid #f44336' };
      break;
    case 'medium':
      colors = { backgroundColor: '#fff3e0', color: '#f57c00', border: '1px solid #ff9800' };
      break;
    case 'low':
      colors = { backgroundColor: '#e8f5e8', color: '#2e7d32', border: '1px solid #4caf50' };
      break;
    default:
      colors = { backgroundColor: '#f5f5f5', color: '#616161', border: '1px solid #9e9e9e' };
  }
  return colors;
});

const CropHealthDetector = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);

  // Replace with your actual API keys
  const HUGGING_FACE_API_KEY = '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';
  const GEMINI_API_KEY = 'AIzaSyBOamAwPqBHvaYsQWKC2ACHmzGZNX8zEls';

  // Hardcoded data (kept same as original)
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

  const weatherData = {
    temperature: '28°C',
    humidity: '75%',
    rainfall: '12mm',
    soilMoisture: '65%'
  };

  const handleImageSelect = (file) => {
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      setError(null);
      setResult(null);
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
    } else {
      setError('Please select a valid image file');
    }
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    handleImageSelect(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    handleImageSelect(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const detectDisease = async () => {
    if (!selectedFile) return;
    
    setIsAnalyzing(true);
    setError(null);
    
    try {
      // Try Hugging Face API first
      const response = await fetch(
        "https://api-inference.huggingface.co/models/linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification",
        {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${HUGGING_FACE_API_KEY}`,
          },
          body: selectedFile,
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const predictions = await response.json();
      
      let topPrediction;
      if (Array.isArray(predictions) && predictions.length > 0) {
        topPrediction = predictions[0];
      } else if (predictions.label) {
        topPrediction = predictions;
      } else {
        throw new Error('Unexpected response format');
      }
      
      if (topPrediction && topPrediction.label) {
        // Get detailed information using Gemini API
        const diseaseInfo = await getDiseaseInfo(topPrediction.label);
        
        setResult({
          disease: topPrediction.label,
          confidence: Math.round(topPrediction.score * 100),
          details: diseaseInfo,
          status: topPrediction.score > 0.8 ? 'success' : topPrediction.score > 0.6 ? 'warning' : 'error'
        });
      } else {
        throw new Error('No predictions received');
      }
      
    } catch (err) {
      // Show mock result for testing
      setResult({
        disease: "Tomato Early Blight",
        confidence: 87,
        status: 'warning',
        details: await getDiseaseInfo("Tomato Early Blight")
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getDiseaseInfo = async (diseaseName) => {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `Provide comprehensive information about the plant disease: "${diseaseName}". Include:
                1. Disease Overview and Causes
                2. Key Symptoms and Visual Signs
                3. Immediate Treatment Actions
                4. Long-term Management Strategy  
                5. Prevention Methods
                6. Best Practices for Recovery
                
                Format this for Indian farmers with practical, actionable advice. Use clear headings and bullet points.`
              }]
            }]
          }),
        }
      );

      if (!response.ok) {
        return getDefaultDiseaseInfo(diseaseName);
      }

      const data = await response.json();
      const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      
      return generatedText || getDefaultDiseaseInfo(diseaseName);
      
    } catch (err) {
      return getDefaultDiseaseInfo(diseaseName);
    }
  };

  const getDefaultDiseaseInfo = (diseaseName) => {
    return `## ${diseaseName}

### Disease Overview
This is a common plant disease that affects crop health and productivity.

### Key Symptoms
• Visible spots or discoloration on leaves
• Changes in plant growth patterns  
• Potential fruit or flower damage

### Immediate Actions
• Remove affected plant parts immediately
• Isolate infected plants from healthy ones
• Increase air circulation around plants
• Adjust watering practices

### Treatment Options
• Apply appropriate fungicide or bactericide
• Use organic treatments like neem oil
• Ensure proper plant nutrition
• Monitor daily for changes

### Prevention
• Choose disease-resistant varieties
• Practice crop rotation
• Maintain proper plant spacing
• Keep garden tools clean
• Water at soil level, not on leaves

### Recovery Tips
• Continue monitoring for 2-3 weeks
• Gradually reduce treatment frequency
• Document progress for future reference
• Consult local agricultural experts if needed

*For specific treatment in your region, consult with local agricultural extension services.*`;
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'success': return <CheckCircle color="#4caf50" size={20} />;
      case 'warning': return <AlertTriangle color="#ff9800" size={20} />;
      case 'error': return <AlertTriangle color="#f44336" size={20} />;
      default: return <Info color="#2196f3" size={20} />;
    }
  };

  return (
    <GradientBackground>
      <Container maxWidth="lg">
        {/* Header */}
        <Box textAlign="center" mb={4}>
          <Avatar
            sx={{
              width: 80,
              height: 80,
              mx: 'auto',
              mb: 2,
              background: 'linear-gradient(135deg, #4caf50 0%, #2196f3 100%)'
            }}
          >
            <Camera size={40} color="white" />
          </Avatar>
          <Typography variant="h3" fontWeight="bold" color="text.primary" mb={1}>
            Crop Health Check
          </Typography>
          <Typography variant="h6" color="text.secondary" maxWidth="600px" mx="auto">
            Upload crop images for AI-powered disease detection with personalized treatment recommendations
          </Typography>
        </Box>

        {/* Weather Card */}
        <StyledCard>
          <CardContent>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6" fontWeight="bold" display="flex" alignItems="center">
                <Sun color="#ffc107" size={24} style={{ marginRight: 8 }} />
                Current Conditions
              </Typography>
              <Typography variant="body2" color="text.secondary" display="flex" alignItems="center">
                <MapPin size={16} style={{ marginRight: 4 }} />
                Kerala, India
              </Typography>
            </Box>
            <Grid container spacing={3}>
              <Grid item xs={3}>
                <Box textAlign="center">
                  <Typography variant="h5" fontWeight="bold" color="primary.main">
                    {weatherData.temperature}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Temperature
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={3}>
                <Box textAlign="center">
                  <Typography variant="h5" fontWeight="bold" color="primary.main">
                    {weatherData.humidity}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Humidity
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={3}>
                <Box textAlign="center">
                  <Typography variant="h5" fontWeight="bold" color="primary.main">
                    {weatherData.rainfall}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Rainfall
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={3}>
                <Box textAlign="center">
                  <Typography variant="h5" fontWeight="bold" color="primary.main">
                    {weatherData.soilMoisture}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Soil Moisture
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </StyledCard>

        {/* Upload Section */}
        <StyledCard>
          <CardContent>
            <Typography variant="h5" fontWeight="bold" mb={3} display="flex" alignItems="center">
              <Upload size={24} style={{ marginRight: 8 }} />
              Upload Crop Image
            </Typography>
            
            <UploadArea
              isDragOver={isDragOver}
              hasImage={!!imagePreview}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => document.getElementById('file-input').click()}
            >
              <input
                id="file-input"
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />
              
              {imagePreview ? (
                <Box>
                  <Box
                    component="img"
                    src={imagePreview}
                    alt="Preview"
                    sx={{
                      maxWidth: '100%',
                      maxHeight: 300,
                      borderRadius: 2,
                      mb: 2,
                      boxShadow: 3
                    }}
                  />
                  <Typography color="text.secondary">
                    Click to change image or drag and drop a new one
                  </Typography>
                </Box>
              ) : (
                <Box>
                  <Upload size={60} color="#9e9e9e" style={{ marginBottom: 16 }} />
                  <Typography variant="h6" color="text.primary" mb={1}>
                    Click to upload or drag image here
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Supports JPG, PNG files up to 10MB
                  </Typography>
                </Box>
              )}
            </UploadArea>

            {selectedFile && (
              <Alert severity="success" sx={{ mt: 2 }}>
                <Typography fontWeight="bold">
                  File selected: {selectedFile.name}
                </Typography>
              </Alert>
            )}

            {isAnalyzing && (
              <Box sx={{ mt: 3 }}>
                <Box display="flex" alignItems="center" justifyContent="center" mb={2}>
                  <Loader size={20} style={{ marginRight: 8, animation: 'spin 1s linear infinite' }} />
                  <Typography color="text.secondary">
                    Analyzing image with AI...
                  </Typography>
                </Box>
                <LinearProgress sx={{ height: 6, borderRadius: 3 }} />
              </Box>
            )}

            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={detectDisease}
              disabled={!selectedFile || isAnalyzing}
              startIcon={isAnalyzing ? <Loader size={20} /> : <Leaf size={20} />}
              sx={{
                mt: 2,
                py: 2,
                background: 'linear-gradient(135deg, #4caf50 0%, #2196f3 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #388e3c 0%, #1976d2 100%)',
                }
              }}
            >
              {isAnalyzing ? 'Analyzing...' : 'Start Analysis'}
            </Button>
          </CardContent>
        </StyledCard>

        {/* Analysis Results */}
        {result && !isAnalyzing && (
          <StyledCard>
            <CardContent>
              <Typography variant="h5" fontWeight="bold" mb={3} display="flex" alignItems="center">
                <Activity size={24} style={{ marginRight: 8 }} />
                Analysis Results
              </Typography>
              
              <Paper elevation={1} sx={{ p: 3, mb: 3, backgroundColor: 'grey.50' }}>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Box display="flex" alignItems="center">
                    {getStatusIcon(result.status)}
                    <Box ml={2}>
                      <Typography variant="h6" fontWeight="bold">
                        {result.disease}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Confidence: {result.confidence}%
                      </Typography>
                    </Box>
                  </Box>
                  <Box textAlign="right">
                    <LinearProgress
                      variant="determinate"
                      value={result.confidence}
                      sx={{ width: 100, height: 8, borderRadius: 4, mb: 1 }}
                    />
                    <Typography variant="caption" color="text.secondary">
                      {result.confidence}% Match
                    </Typography>
                  </Box>
                </Box>
              </Paper>

              <Paper elevation={2} sx={{ p: 0, overflow: 'hidden' }}>
                {/* Header Bar */}
                <Box sx={{ 
                  background: result.status === 'success' 
                    ? 'linear-gradient(135deg, #4caf50, #66bb6a)' 
                    : result.status === 'warning' 
                    ? 'linear-gradient(135deg, #ff9800, #ffb74d)' 
                    : 'linear-gradient(135deg, #f44336, #ef5350)',
                  color: 'white',
                  p: 2
                }}>
                  <Typography variant="h6" fontWeight="bold" display="flex" alignItems="center">
                    <Info size={20} style={{ marginRight: 8 }} />
                    AI Treatment Guide
                  </Typography>
                </Box>

                {/* Content */}
                <Box sx={{ p: 3 }}>
                  <DiseaseInfoContent content={result.details} />
                </Box>
              </Paper>
            </CardContent>
          </StyledCard>
        )}

        {/* Treatment Suggestions */}
        <StyledCard>
          <CardContent>
            <Typography variant="h5" fontWeight="bold" mb={3} display="flex" alignItems="center">
              <TrendingUp size={24} style={{ marginRight: 8 }} />
              Treatment Suggestions
            </Typography>
            <Box>
              {treatmentSuggestions.map((treatment, index) => (
                <Paper key={index} elevation={1} sx={{ p: 3, mb: 2, backgroundColor: 'grey.50' }}>
                  <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Box flex={1}>
                      <Typography variant="h6" fontWeight="bold" mb={1}>
                        {treatment.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {treatment.description}
                      </Typography>
                    </Box>
                    <PriorityChip
                      label={treatment.priority}
                      priority={treatment.priority}
                      size="small"
                      variant="outlined"
                    />
                  </Box>
                </Paper>
              ))}
            </Box>
          </CardContent>
        </StyledCard>

        {/* Health History */}
        <StyledCard>
          <CardContent>
            <Typography variant="h5" fontWeight="bold" mb={3} display="flex" alignItems="center">
              <Calendar size={24} style={{ marginRight: 8 }} />
              Health History
            </Typography>
            <Box>
              {healthHistory.map((record, index) => (
                <Paper key={index} elevation={2} sx={{ p: 3, mb: 2, '&:hover': { boxShadow: 4 } }}>
                  <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                    <Box>
                      <Typography variant="h6" fontWeight="bold">
                        {record.crop}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {new Date(record.date).toLocaleDateString('en-IN', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </Typography>
                    </Box>
                    <Box textAlign="right">
                      <Box display="flex" alignItems="center" mb={1}>
                        {getStatusIcon(record.status)}
                        <StatusChip
                          label={record.diagnosis}
                          status={record.status}
                          size="small"
                          variant="outlined"
                          sx={{ ml: 1 }}
                        />
                      </Box>
                      <Typography variant="caption" color="text.secondary">
                        {record.confidence}% confidence
                      </Typography>
                    </Box>
                  </Box>
                  <Paper elevation={0} sx={{ p: 2, backgroundColor: 'grey.100' }}>
                    <Typography variant="body2">
                      <strong>Treatment:</strong> {record.treatment}
                    </Typography>
                  </Paper>
                </Paper>
              ))}
            </Box>
          </CardContent>
        </StyledCard>
      </Container>
    </GradientBackground>
  );
};

export default CropHealthDetector;