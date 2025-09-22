import React, { useState, useRef, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  Card, 
  CardContent, 
  TextField, 
  Button, 
  Box, 
  Avatar,
  Paper,
  IconButton,
  Fab,
  Alert
} from '@mui/material';
import { 
  MessageCircle, 
  Send, 
  Mic, 
  MicOff,
  User,
  Bot,
  Sparkles
} from 'lucide-react';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Namaste! I'm your AI farming assistant. Ask me about crop care, diseases, weather, or farming techniques. How can I help you today?",
      sender: 'bot',
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (inputText.trim()) {
      const userMessage = {
        id: messages.length + 1,
        text: inputText,
        sender: 'user',
        timestamp: new Date().toLocaleTimeString()
      };

      setMessages(prev => [...prev, userMessage]);
      setInputText('');
      setIsTyping(true);

      // Simulate AI response
      setTimeout(() => {
        const botResponse = generateBotResponse(inputText);
        const botMessage = {
          id: messages.length + 2,
          text: botResponse,
          sender: 'bot',
          timestamp: new Date().toLocaleTimeString()
        };
        setMessages(prev => [...prev, botMessage]);
        setIsTyping(false);
      }, 2000);
    }
  };

  const generateBotResponse = (userInput) => {
    const input = userInput.toLowerCase();
    
    if (input.includes('rice') || input.includes('നെൽ')) {
      return "For rice cultivation in Kerala: Plant during monsoon (June-July). Ensure proper water management - fields should have 2-3cm standing water. Apply organic manure before transplanting. Watch for blast disease and stem borer. Expected yield: 3-4 tons per acre.";
    } else if (input.includes('coconut') || input.includes('തെങ്ങ്')) {
      return "Coconut trees need well-drained soil and regular watering. Apply organic manure every 6 months. Watch for red palm weevil and rhinoceros beetle. Harvest mature nuts every 2 months. A healthy tree yields 80-100 nuts annually.";
    } else if (input.includes('pepper') || input.includes('കുരുമുളക്')) {
      return "Black pepper grows well with support trees. Ensure good drainage and shade. Apply compost twice yearly. Watch for foot rot disease. Harvest when peppercorns turn red. Expected yield: 2-3 kg per vine.";
    } else if (input.includes('weather') || input.includes('rain')) {
      return "Current weather in Kerala shows partly cloudy conditions with 20% chance of rain. Good time for field preparation. Monsoon season (June-September) is ideal for rice and other crops. Check weather before spraying pesticides.";
    } else if (input.includes('disease') || input.includes('pest')) {
      return "Common crop diseases in Kerala include blast in rice, leaf spot in coconut, and foot rot in pepper. Use organic neem oil spray as preventive measure. For specific diagnosis, please upload crop images in the Health Check section.";
    } else if (input.includes('fertilizer') || input.includes('manure')) {
      return "Use organic compost as base fertilizer. For rice: NPK 50:25:25 kg per acre. For coconut: 50kg organic manure + 1.5kg urea per tree annually. Always do soil testing before applying chemical fertilizers.";
    } else if (input.includes('price') || input.includes('market')) {
      return "Current market rates in Kerala: Rice - ₹25-30/kg, Coconut - ₹25-30 per nut, Black Pepper - ₹400-450/kg. Prices vary by quality and location. Check Market section for live updates.";
    } else {
      return "I understand you're asking about farming. Could you be more specific? I can help with crop care, disease identification, weather advice, market prices, or farming techniques. Feel free to ask in English or Malayalam!";
    }
  };

  const handleVoiceToggle = () => {
    setIsRecording(!isRecording);
    // Voice recording functionality would be implemented here
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        setInputText("Voice input detected: How to treat coconut leaf disease?");
      }, 3000);
    }
  };

  const quickQuestions = [
    "How to grow rice?",
    "Coconut tree care",
    "Weather forecast",
    "Market prices",
    "Pest control tips"
  ];

  return (
    <Container maxWidth="sm" sx={{ py: 2, height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <Box textAlign="center" mb={2}>
        <Avatar
          sx={{
            width: 56,
            height: 56,
            mx: 'auto',
            mb: 1,
            bgcolor: 'secondary.main'
          }}
        >
          <MessageCircle size={28} />
        </Avatar>
        <Typography variant="h6" fontWeight="bold">
          AI Farming Assistant
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Ask questions in English or Malayalam
        </Typography>
      </Box>

      {/* Vapi.AI Integration Notice */}
      <Alert severity="info" sx={{ mb: 2 }}>
        <Box display="flex" alignItems="center">
          <Sparkles size={16} />
          <Typography variant="body2" sx={{ ml: 1 }}>
            Powered by advanced AI • Voice support coming soon
          </Typography>
        </Box>
      </Alert>

      {/* Quick Questions */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="subtitle2" gutterBottom>
          Quick Questions:
        </Typography>
        <Box display="flex" gap={1} flexWrap="wrap">
          {quickQuestions.map((question, index) => (
            <Button
              key={index}
              size="small"
              variant="outlined"
              onClick={() => setInputText(question)}
              sx={{ fontSize: '0.75rem', textTransform: 'none' }}
            >
              {question}
            </Button>
          ))}
        </Box>
      </Box>

      {/* Messages Container */}
      <Box 
        sx={{ 
          flex: 1, 
          overflowY: 'auto', 
          mb: 2,
          '&::-webkit-scrollbar': { width: '4px' },
          '&::-webkit-scrollbar-thumb': { backgroundColor: '#ccc', borderRadius: '4px' }
        }}
      >
        {messages.map((message) => (
          <Box
            key={message.id}
            display="flex"
            justifyContent={message.sender === 'user' ? 'flex-end' : 'flex-start'}
            mb={2}
          >
            <Box display="flex" alignItems="flex-start" maxWidth="85%">
              {message.sender === 'bot' && (
                <Avatar sx={{ bgcolor: 'primary.main', mr: 1, width: 32, height: 32 }}>
                  <Bot size={16} />
                </Avatar>
              )}
              
              <Paper
                elevation={2}
                sx={{
                  p: 2,
                  bgcolor: message.sender === 'user' ? 'primary.main' : 'grey.100',
                  color: message.sender === 'user' ? 'white' : 'text.primary',
                  borderRadius: 2,
                  borderBottomRightRadius: message.sender === 'user' ? 0 : 2,
                  borderBottomLeftRadius: message.sender === 'bot' ? 0 : 2,
                }}
              >
                <Typography variant="body2">
                  {message.text}
                </Typography>
                <Typography 
                  variant="caption" 
                  sx={{ 
                    opacity: 0.7, 
                    display: 'block', 
                    mt: 0.5,
                    textAlign: message.sender === 'user' ? 'right' : 'left'
                  }}
                >
                  {message.timestamp}
                </Typography>
              </Paper>

              {message.sender === 'user' && (
                <Avatar sx={{ bgcolor: 'secondary.main', ml: 1, width: 32, height: 32 }}>
                  <User size={16} />
                </Avatar>
              )}
            </Box>
          </Box>
        ))}

        {isTyping && (
          <Box display="flex" alignItems="center" mb={2}>
            <Avatar sx={{ bgcolor: 'primary.main', mr: 1, width: 32, height: 32 }}>
              <Bot size={16} />
            </Avatar>
            <Paper elevation={2} sx={{ p: 2, bgcolor: 'grey.100' }}>
              <Typography variant="body2">
                AI is typing...
              </Typography>
            </Paper>
          </Box>
        )}
        
        <div ref={messagesEndRef} />
      </Box>

      {/* Input Section */}
      <Box display="flex" alignItems="center" gap={1}>
        <Fab
          size="small"
          color={isRecording ? "error" : "primary"}
          onClick={handleVoiceToggle}
          sx={{ minWidth: 'auto' }}
        >
          {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
        </Fab>
        
        <TextField
          fullWidth
          placeholder="Type your farming question..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          size="small"
          variant="outlined"
        />
        
        <IconButton 
          color="primary" 
          onClick={handleSendMessage}
          disabled={!inputText.trim()}
        >
          <Send size={20} />
        </IconButton>
      </Box>
    </Container>
  );
};

export default Chatbot;