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
  Button,
  TextField,
  Fab,
  Divider,
  Badge,
  Alert
} from '@mui/material';
import { 
  Users, 
  MessageSquare, 
  Plus,
  ThumbsUp,
  Reply,
  Star,
  Phone,
  Mail,
  Award,
  HelpCircle,
  CheckCircle
} from 'lucide-react';

const Community = () => {
  const [showAddPost, setShowAddPost] = useState(false);
  const [newPost, setNewPost] = useState('');

  const forumPosts = [
    {
      id: 1,
      author: 'Ravi Kumar',
      avatar: 'RK',
      location: 'Thrissur',
      time: '2 hours ago',
      title: 'Best time to harvest coconuts?',
      content: 'My coconut trees are ready for harvest. What signs should I look for to know the perfect time? Any tips for maximizing yield?',
      likes: 12,
      replies: 5,
      tags: ['coconut', 'harvest', 'timing'],
      solved: false
    },
    {
      id: 2,
      author: 'Priya Nair',
      avatar: 'PN',
      location: 'Kochi',
      time: '5 hours ago',
      title: 'Organic pest control for rice?',
      content: 'Facing pest issues in my rice field. Looking for organic solutions that won\'t harm the crop or environment. Any success stories?',
      likes: 18,
      replies: 8,
      tags: ['rice', 'organic', 'pest-control'],
      solved: true
    },
    {
      id: 3,
      author: 'Suresh Menon',
      avatar: 'SM',
      location: 'Idukki',
      time: '1 day ago',
      title: 'Black pepper market rates declining',
      content: 'Pepper prices have dropped significantly this season. What are other pepper farmers doing? Should we wait or sell now?',
      likes: 25,
      replies: 12,
      tags: ['pepper', 'market', 'pricing'],
      solved: false
    }
  ];

  const successStories = [
    {
      farmer: 'Krishnan Nair',
      location: 'Palakkad',
      story: 'Increased rice yield by 40% using organic farming methods',
      achievement: 'From 2.5 to 3.5 tons per acre',
      method: 'SRI technique + organic fertilizers',
      timeframe: '2 seasons',
      image: '👨‍🌾'
    },
    {
      farmer: 'Lakshmi Devi',
      location: 'Wayanad',
      story: 'Started pepper intercropping and doubled income',
      achievement: 'Additional ₹80,000 annual income',
      method: 'Pepper vines with coffee plants',
      timeframe: '3 years',
      image: '👩‍🌾'
    },
    {
      farmer: 'Anil Kumar',
      location: 'Kottayam',
      story: 'Successful organic vegetable farming venture',
      achievement: 'Premium market access + 60% profit increase',
      method: 'Direct market sales + certification',
      timeframe: '1.5 years',
      image: '🌱'
    }
  ];

  const helpContacts = [
    {
      service: 'Agricultural Officer',
      name: 'Dr. Rajesh Kumar',
      phone: '+91 98765 43210',
      email: 'agri.officer@kerala.gov.in',
      availability: 'Mon-Fri 9AM-5PM',
      speciality: 'Crop diseases & fertilizers'
    },
    {
      service: 'Veterinary Doctor',
      name: 'Dr. Meera Nair',
      phone: '+91 98765 43211',
      email: 'vet.doctor@kerala.gov.in',
      availability: '24/7 Emergency',
      speciality: 'Cattle & poultry health'
    },
    {
      service: 'Weather Helpline',
      name: 'Kerala Meteorology Dept',
      phone: '1800-425-0025',
      email: 'weather@kerala.gov.in',
      availability: '24/7',
      speciality: 'Weather alerts & forecasting'
    },
    {
      service: 'Crop Insurance',
      name: 'National Insurance',
      phone: '1800-200-7710',
      email: 'cropinsurance@nic.co.in',
      availability: 'Mon-Sat 10AM-6PM',
      speciality: 'PMFBY scheme support'
    }
  ];

  const handleAddPost = () => {
    if (newPost.trim()) {
      // Add new post logic here
      setNewPost('');
      setShowAddPost(false);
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
            bgcolor: 'secondary.main'
          }}
        >
          <Users size={32} />
        </Avatar>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Community & Help
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Connect with fellow farmers and get expert help
        </Typography>
      </Box>

      {/* Quick Stats */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={4}>
          <Card sx={{ textAlign: 'center' }}>
            <CardContent sx={{ py: 2 }}>
              <Typography variant="h6" fontWeight="bold" color="primary">
                1.2K+
              </Typography>
              <Typography variant="caption">
                Active Farmers
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={4}>
          <Card sx={{ textAlign: 'center' }}>
            <CardContent sx={{ py: 2 }}>
              <Typography variant="h6" fontWeight="bold" color="success.main">
                850+
              </Typography>
              <Typography variant="caption">
                Solved Issues
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={4}>
          <Card sx={{ textAlign: 'center' }}>
            <CardContent sx={{ py: 2 }}>
              <Typography variant="h6" fontWeight="bold" color="info.main">
                24/7
              </Typography>
              <Typography variant="caption">
                Help Available
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Farmer Q&A Forum */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="h6" fontWeight="bold">
              <MessageSquare size={20} style={{ marginRight: 8 }} />
              Q&A Forum
            </Typography>
            <Button 
              size="small" 
              startIcon={<Plus size={16} />}
              onClick={() => setShowAddPost(true)}
            >
              Ask Question
            </Button>
          </Box>

          {showAddPost && (
            <Box sx={{ mb: 3, p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
              <TextField
                fullWidth
                multiline
                rows={3}
                placeholder="Ask your farming question..."
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                sx={{ mb: 2 }}
              />
              <Box display="flex" gap={1}>
                <Button variant="contained" size="small" onClick={handleAddPost}>
                  Post Question
                </Button>
                <Button variant="outlined" size="small" onClick={() => setShowAddPost(false)}>
                  Cancel
                </Button>
              </Box>
            </Box>
          )}

          {forumPosts.map((post, index) => (
            <Box key={post.id}>
              <Box display="flex" alignItems="start" gap={2} py={2}>
                <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
                  {post.avatar}
                </Avatar>
                <Box flex={1}>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                    <Box>
                      <Typography variant="body2" fontWeight="bold">
                        {post.author}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {post.location} • {post.time}
                      </Typography>
                    </Box>
                    {post.solved && (
                      <Chip 
                        icon={<CheckCircle size={16} />} 
                        label="Solved" 
                        color="success" 
                        size="small"
                      />
                    )}
                  </Box>
                  
                  <Typography variant="body1" fontWeight="bold" gutterBottom>
                    {post.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" paragraph>
                    {post.content}
                  </Typography>
                  
                  <Box display="flex" flexWrap="wrap" gap={0.5} mb={2}>
                    {post.tags.map((tag, tagIndex) => (
                      <Chip key={tagIndex} label={tag} size="small" variant="outlined" />
                    ))}
                  </Box>
                  
                  <Box display="flex" gap={2}>
                    <Button 
                      size="small" 
                      startIcon={<ThumbsUp size={16} />}
                      sx={{ textTransform: 'none' }}
                    >
                      {post.likes}
                    </Button>
                    <Button 
                      size="small" 
                      startIcon={<Reply size={16} />}
                      sx={{ textTransform: 'none' }}
                    >
                      {post.replies} replies
                    </Button>
                  </Box>
                </Box>
              </Box>
              {index < forumPosts.length - 1 && <Divider />}
            </Box>
          ))}
        </CardContent>
      </Card>

      {/* Success Stories */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom fontWeight="bold">
            <Star size={20} style={{ marginRight: 8 }} />
            Success Stories
          </Typography>
          
          {successStories.map((story, index) => (
            <Card key={index} variant="outlined" sx={{ mb: 2 }}>
              <CardContent>
                <Box display="flex" alignItems="center" mb={2}>
                  <Typography variant="h4" sx={{ mr: 2 }}>
                    {story.image}
                  </Typography>
                  <Box>
                    <Typography variant="body1" fontWeight="bold">
                      {story.farmer}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {story.location} • {story.timeframe}
                    </Typography>
                  </Box>
                  <Box flex={1} />
                  <Award size={20} color="#FF8F00" />
                </Box>
                
                <Typography variant="body2" paragraph>
                  <strong>{story.story}</strong>
                </Typography>
                
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="success.main" fontWeight="bold">
                      {story.achievement}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Method: {story.method}
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      {/* Emergency & Help Contacts */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom fontWeight="bold">
            <HelpCircle size={20} style={{ marginRight: 8 }} />
            Emergency & Support
          </Typography>
          
          <Alert severity="info" sx={{ mb: 2 }}>
            For emergencies, call immediately. For general queries, try Q&A forum first.
          </Alert>
          
          {helpContacts.map((contact, index) => (
            <Card key={index} variant="outlined" sx={{ mb: 2 }}>
              <CardContent sx={{ p: 2 }}>
                <Typography variant="body1" fontWeight="bold" color="primary" gutterBottom>
                  {contact.service}
                </Typography>
                <Typography variant="body2" gutterBottom>
                  <strong>{contact.name}</strong>
                </Typography>
                <Typography variant="body2" gutterBottom>
                  <strong>Speciality:</strong> {contact.speciality}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Available: {contact.availability}
                </Typography>
                
                <Box display="flex" gap={1} mt={2}>
                  <Button 
                    size="small" 
                    variant="contained" 
                    startIcon={<Phone size={16} />}
                    href={`tel:${contact.phone}`}
                  >
                    Call
                  </Button>
                  <Button 
                    size="small" 
                    variant="outlined" 
                    startIcon={<Mail size={16} />}
                    href={`mailto:${contact.email}`}
                  >
                    Email
                  </Button>
                </Box>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>
    </Container>
  );
};

export default Community;