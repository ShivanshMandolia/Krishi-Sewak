import { useState, useRef, useEffect, useCallback } from 'react';
import {
  MessageCircle,
  Send,
  User,
  Robot,
  Cloud,
  Thermometer,
  Droplets,
  Wind,
  Phone,
  PhoneOff,
  Loader
} from 'lucide-react';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Namaste! I'm your AI farming assistant with voice support. I can help you with crop care, real-time weather, diseases, and farming techniques. You can type or speak to me!",
      sender: 'bot',
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isCallActive, setIsCallActive] = useState(false);
  const [weatherData, setWeatherData] = useState(null);
  const [loadingWeather, setLoadingWeather] = useState(false);
  const messagesEndRef = useRef(null);
  const vapiRef = useRef(null);

  // API Keys (In production, these should be environment variables)
  const VAPI_API_KEY = '56c14be8-1029-4df6-9d45-bc4cadfc88b6';
  const OPENWEATHER_API_KEY = '1b2b81e52eb42394b633fbea60775660';
  const GEMINI_API_KEY = 'AIzaSyBOamAwPqBHvaYsQWKC2ACHmzGZNX8zEls';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initialize Vapi
  useEffect(() => {
    const initializeVapi = () => {
      try {
        if (window.Vapi) {
          console.log('Initializing Vapi with key:', VAPI_API_KEY);
          try {
            vapiRef.current = new window.Vapi(VAPI_API_KEY);
          } catch (err) {
            console.error('Error constructing Vapi:', err);
            addBotMessage('Voice system failed to initialize correctly. Voice features are unavailable.');
            return;
          }
          
              vapiRef.current.on('call-start', () => {
            console.log('Call started');
            setIsCallActive(true);
                addBotMessage("🎙️ Voice call started! I am listening to your farming questions.");
          });

          vapiRef.current.on('call-end', () => {
            console.log('Call ended');
            setIsCallActive(false);
            addBotMessage("📞 Voice call ended. You can continue typing or start another voice call.");
          });

          vapiRef.current.on('speech-start', () => {
            console.log('User started speaking');
          });

          vapiRef.current.on('speech-end', () => {
            console.log('User stopped speaking');
          });

          vapiRef.current.on('message', (message) => {
            console.log('Vapi message received:', message);
            if (message.type === 'transcript' && message.role === 'user' && message.transcript) {
              addUserMessage(`🎤 ${message.transcript}`);
              // Use the memoized handler to avoid stale closures
              try {
                handleAIResponse(message.transcript);
              } catch (err) {
                console.error('Error handling Vapi transcript:', err);
                addBotMessage('Sorry, I had trouble processing your voice input. Please try typing your question.');
              }
            }
          });

          vapiRef.current.on('error', (error) => {
            console.error('Vapi error:', error);
            addBotMessage("❌ Voice system error. Please try again or continue typing.");
            setIsCallActive(false);
          });

          console.log('Vapi initialized successfully');
        } else {
          console.log('Vapi not available on window object');
        }
      } catch (error) {
        console.error('Error initializing Vapi:', error);
      }
    };

    // Load Vapi SDK
    if (!window.Vapi) {
      console.log('Loading Vapi SDK...');
      const script = document.createElement('script');
      let didLoad = false;
      script.src = 'https://cdn.jsdelivr.net/npm/@vapi-ai/web@latest/dist/index.js';
      script.async = true;
      script.onload = () => {
        didLoad = true;
        console.log('Vapi SDK loaded');
        // initialize when available
        setTimeout(initializeVapi, 800);
      };
      script.onerror = (error) => {
        console.error('Failed to load Vapi SDK:', error);
        addBotMessage('Voice system failed to load. You can still type your queries.');
      };
      document.head.appendChild(script);

      // Safety timeout: if SDK didn't load in 8s, warn user
      setTimeout(() => {
        if (!didLoad && !window.Vapi) {
          console.warn('Vapi SDK load timed out');
          addBotMessage('Voice system is taking too long to load. Please try again later or continue typing.');
        }
      }, 8000);
    } else {
      initializeVapi();
    }

    // Load initial weather data
    fetchWeatherData();
  }, [handleAIResponse]);

  const addUserMessage = (text) => {
    const userMessage = {
      id: Date.now(),
      text,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString()
    };
    setMessages(prev => [...prev, userMessage]);
  };

  const addBotMessage = (text) => {
    const botMessage = {
      id: Date.now(),
      text,
      sender: 'bot',
      timestamp: new Date().toLocaleTimeString()
    };
    setMessages(prev => [...prev, botMessage]);
  };

  // Fetch weather data
  const fetchWeatherData = async (city = 'Kerala, IN') => {
    setLoadingWeather(true);
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${OPENWEATHER_API_KEY}&units=metric`
      );
      const data = await response.json();
      if (response.ok) {
        setWeatherData(data);
      } else {
        console.error('Weather API error:', data.message);
      }
    } catch (error) {
      console.error('Error fetching weather:', error);
    } finally {
      setLoadingWeather(false);
    }
  };

  // Enhanced AI response using Gemini API
  const getGeminiResponse = useCallback(async (question) => {
    try {
      // Small helper: Abort fetch if it takes too long (10s)
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10000);
      const enhancedPrompt = `You are an expert farming assistant for Kerala, India. The user asks: "${question}"

Provide helpful, practical advice for Kerala farmers including specific techniques, local varieties, seasonal considerations, and solutions to common problems. Keep response under 150 words and easy to understand.`;

      const requestBody = {
        contents: [{
          parts: [{
            text: enhancedPrompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 300,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH", 
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      };

      console.log('Calling Gemini API with:', requestBody);

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(requestBody),
          signal: controller.signal
        }
      );

      clearTimeout(timeout);

      const data = await response.json();
      console.log('Gemini API response:', data);

      if (!response.ok) {
        console.error('Gemini returned non-OK status', response.status, data);
        throw new Error(`API Error: ${data.error?.message || 'Unknown error'}`);
      }

      if (data.candidates && data.candidates.length > 0 && 
          data.candidates[0].content && 
          data.candidates[0].content.parts && 
          data.candidates[0].content.parts.length > 0) {
        return data.candidates[0].content.parts[0].text;
      } else {
        console.log('No valid response structure from Gemini');
        throw new Error('Invalid response structure from Gemini');
      }
    } catch (err) {
      if (err.name === 'AbortError') {
        console.error('Gemini request timed out');
      } else {
        console.error('Gemini API error:', err);
      }
      // Surface a short error message to the user and return fallback response
      addBotMessage('⚠️ AI service is currently slow or unavailable. Showing a helpful fallback response.');
      return generateFallbackResponse(question);
    }
  }, [GEMINI_API_KEY, generateFallbackResponse]);

  const generateFallbackResponse = useCallback((userInput) => {
    const input = userInput.toLowerCase();
    
    if (input.includes('weather')) {
      if (weatherData) {
        return `Current weather in ${weatherData.name}: ${weatherData.weather[0].description}, ${weatherData.main.temp}°C. Humidity: ${weatherData.main.humidity}%. Wind: ${weatherData.wind.speed} m/s. ${getWeatherFarmingAdvice()}`;
      }
      return "Let me check the current weather conditions for you...";
    }
    
    if (input.includes('rice') || input.includes('നെൽ')) {
      return "For rice in Kerala: Best planting during June-July monsoon. Maintain 2-3cm water depth. Use organic manure before transplanting. Watch for blast disease and stem borer. Varieties like Uma, Priyanka work well here.";
    }
    
    if (input.includes('coconut') || input.includes('തെങ്ങ്')) {
      return "Coconut care in Kerala: Plant in well-drained soil, apply 50kg organic manure annually. Watch for red palm weevil - use pheromone traps. Regular harvest every 2 months gives 80-100 nuts per tree yearly.";
    }
    
    return "I understand you're asking about farming. Could you be more specific? I can help with crops, weather, diseases, or market information. Feel free to ask in English or Malayalam!";
  }, [weatherData, getWeatherFarmingAdvice]);

  const getWeatherFarmingAdvice = useCallback(() => {
    if (!weatherData) return "";

    const temp = weatherData.main.temp;
    const humidity = weatherData.main.humidity;
    const description = weatherData.weather[0].description;

    if (description.includes('rain')) {
      return "Good time for rice cultivation and field preparation.";
    }
    if (temp > 35) {
      return "High temperature - ensure adequate irrigation for crops.";
    }
    if (humidity > 80) {
      return "High humidity - watch for fungal diseases in crops.";
    }
    return "Good conditions for most farming activities.";
  }, [weatherData]);

  const handleAIResponse = useCallback(async (question) => {
    setIsTyping(true);
    try {
      const response = await getGeminiResponse(question);
      setTimeout(() => {
        addBotMessage(response);
        setIsTyping(false);
      }, 1000);
    } catch (err) {
      console.error('Error in handleAIResponse:', err);
      setTimeout(() => {
        addBotMessage(generateFallbackResponse(question));
        setIsTyping(false);
      }, 1000);
    }
  }, [getGeminiResponse, generateFallbackResponse]);

  const handleSendMessage = () => {
    if (inputText.trim()) {
      addUserMessage(inputText);
      handleAIResponse(inputText);
      setInputText('');
    }
  };

  const handleVoiceCall = async () => {
    console.log('Voice call button clicked, vapiRef.current:', vapiRef.current);

    if (!vapiRef.current) {
      console.log('Vapi not initialized yet');
      addBotMessage('Voice system is still loading. Please try again in a moment.');
      return;
    }

    // prefer method names 'start' / 'stop' but guard existence
    if (isCallActive) {
      console.log('Stopping call');
      try {
        if (typeof vapiRef.current.stop === 'function') {
          await vapiRef.current.stop();
        } else if (typeof vapiRef.current.stopCall === 'function') {
          await vapiRef.current.stopCall();
        } else {
          console.warn('No stop method found on Vapi instance', vapiRef.current);
          addBotMessage('Unable to stop the voice call cleanly.');
        }
        setIsCallActive(false);
      } catch (err) {
        console.error('Error stopping Vapi call:', err);
        addBotMessage('Error while stopping voice call.');
        setIsCallActive(false);
      }
    } else {
      console.log('Starting call');
      try {
        if (typeof vapiRef.current.start === 'function') {
          await vapiRef.current.start({
            transcriber: {
              provider: 'deepgram',
              model: 'nova-2',
              language: 'en-IN',
              keywords: ['farming', 'crop', 'rice', 'coconut', 'pepper', 'weather', 'disease', 'pest']
            },
            model: {
              provider: 'openai',
              model: 'gpt-3.5-turbo',
              temperature: 0.7,
              messages: [
                {
                  role: 'system',
                  content: `You are an expert farming assistant for Kerala, India. Provide practical advice about crops, diseases, weather, and farming techniques. Keep responses under 80 words and speak naturally. Focus on:
                - Rice, coconut, pepper cultivation
                - Monsoon farming practices
                - Disease prevention
                - Organic methods
                - Local varieties suitable for Kerala climate`
                }
              ]
            },
            voice: {
              provider: '11labs',
              voiceId: 'pNInz6obpgDQGcFmaJgB'
            },
            firstMessage: "Hello! I'm your AI farming assistant for Kerala. What farming questions do you have today?"
          });
        } else if (typeof vapiRef.current.startCall === 'function') {
          await vapiRef.current.startCall();
        } else {
          console.error('No start method found on Vapi instance', vapiRef.current);
          addBotMessage('Voice feature is not available with the current SDK.');
          return;
        }
        // set active will also be set via SDK event, but set as fallback
        setIsCallActive(true);
      } catch (error) {
        console.error('Error starting Vapi call:', error);
        addBotMessage('Sorry, there was an error starting the voice call. Please try again or continue typing.');
        setIsCallActive(false);
      }
    }
  };

  const handleQuickQuestion = (question) => {
    setInputText(question);
    addUserMessage(question);
    handleAIResponse(question);
  };

  const quickQuestions = [
    "Current weather for farming",
    "Rice cultivation tips",
    "Coconut tree diseases",
    "Best crops for monsoon",
    "Organic pest control"
  ];

  return (
    <div style={{
      maxWidth: '900px',
      margin: '0 auto',
      padding: '20px',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      backgroundColor: '#f8fffe'
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: 'linear-gradient(45deg, #4CAF50, #2196F3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 16px',
          boxShadow: '0 4px 20px rgba(76, 175, 80, 0.3)'
        }}>
          <MessageCircle size={32} color="white" />
        </div>
        <h1 style={{ 
          margin: '0 0 8px', 
          color: '#2E7D32', 
          fontSize: '2rem',
          fontWeight: '700'
        }}>
          AI Farming Assistant
        </h1>
        <p style={{ 
          margin: 0, 
          color: '#666', 
          fontSize: '14px'
        }}>
          Voice-enabled • Real-time weather • Kerala farming expert
        </p>
      </div>

      {/* Weather loading */}
      {loadingWeather && !weatherData && (
        <div style={{
          background: 'linear-gradient(135deg, #FFF8E1, #E8F5E8)',
          borderRadius: '12px',
          padding: '12px',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <Loader size={18} color="#4CAF50" />
          <div style={{ color: '#666' }}>Loading weather data...</div>
        </div>
      )}

      {/* Weather Widget */}
      {weatherData && (
        <div style={{
          background: 'linear-gradient(135deg, #E3F2FD, #E8F5E8)',
          borderRadius: '16px',
          padding: '20px',
          marginBottom: '20px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          border: '1px solid rgba(76, 175, 80, 0.2)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Cloud size={24} color="#1976D2" />
              <div style={{ marginLeft: '12px' }}>
                <h3 style={{ margin: '0 0 4px', color: '#1976D2', fontSize: '1.1rem' }}>
                  {weatherData.name}
                </h3>
                <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>
                  {weatherData.weather[0].description}
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <Thermometer size={16} color="#FF5722" />
                <span style={{ fontSize: '14px', marginLeft: '4px' }}>
                  {weatherData.main.temp}°C
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <Droplets size={16} color="#2196F3" />
                <span style={{ fontSize: '14px', marginLeft: '4px' }}>
                  {weatherData.main.humidity}%
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <Wind size={16} color="#607D8B" />
                <span style={{ fontSize: '14px', marginLeft: '4px' }}>
                  {weatherData.wind.speed}m/s
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Voice Call Status */}
      {isCallActive && (
        <div style={{
          backgroundColor: '#E8F5E8',
          border: '1px solid #4CAF50',
          borderRadius: '12px',
          padding: '12px',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          color: '#2E7D32'
        }}>
          <Phone size={16} />
          <span style={{ marginLeft: '8px', fontSize: '14px' }}>
            Voice call active - I am listening to your questions
          </span>
        </div>
      )}

      {/* Quick Questions */}
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ 
          margin: '0 0 12px', 
          color: '#2E7D32', 
          fontSize: '1rem',
          fontWeight: '600'
        }}>
          Quick Questions:
        </h3>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {quickQuestions.map((question, index) => (
            <button
              key={index}
              onClick={() => handleQuickQuestion(question)}
              style={{
                backgroundColor: '#E8F5E8',
                color: '#2E7D32',
                border: '1px solid #C8E6C9',
                borderRadius: '20px',
                padding: '8px 16px',
                fontSize: '12px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                fontFamily: 'inherit'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#C8E6C9';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#E8F5E8';
              }}
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      {/* Messages Container */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        marginBottom: '20px',
        paddingRight: '8px'
      }}>
        {messages.map((message) => (
          <div
            key={message.id}
            style={{
              display: 'flex',
              justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start',
              marginBottom: '16px'
            }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'flex-start',
              maxWidth: '85%'
            }}>
              {message.sender === 'bot' && (
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: '#4CAF50',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '12px',
                  boxShadow: '0 2px 8px rgba(76, 175, 80, 0.3)',
                  flexShrink: 0
                }}>
                  <Robot size={18} color="white" />
                </div>
              )}
              
              <div style={{
                backgroundColor: message.sender === 'user' ? '#2196F3' : '#F5F5F5',
                color: message.sender === 'user' ? 'white' : '#333',
                borderRadius: '18px',
                borderBottomRightRadius: message.sender === 'user' ? '4px' : '18px',
                borderBottomLeftRadius: message.sender === 'bot' ? '4px' : '18px',
                padding: '16px 20px',
                boxShadow: message.sender === 'user' 
                  ? '0 4px 12px rgba(33, 150, 243, 0.3)'
                  : '0 2px 8px rgba(0,0,0,0.1)',
                position: 'relative'
              }}>
                <p style={{ 
                  margin: '0 0 8px', 
                  lineHeight: '1.6',
                  fontSize: '14px'
                }}>
                  {message.text}
                </p>
                <span style={{ 
                  opacity: 0.8, 
                  fontSize: '11px',
                  textAlign: message.sender === 'user' ? 'right' : 'left',
                  display: 'block'
                }}>
                  {message.timestamp}
                </span>
              </div>

              {message.sender === 'user' && (
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: '#FF9800',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginLeft: '12px',
                  boxShadow: '0 2px 8px rgba(255, 152, 0, 0.3)',
                  flexShrink: 0
                }}>
                  <User size={18} color="white" />
                </div>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: '#4CAF50',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '12px'
            }}>
              <Robot size={18} color="white" />
            </div>
            <div style={{
              backgroundColor: '#F5F5F5',
              borderRadius: '18px',
              padding: '16px 20px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              display: 'flex',
              alignItems: 'center'
            }}>
              <Loader size={16} color="#4CAF50" style={{ 
                animation: 'spin 1s linear infinite',
                marginRight: '8px'
              }} />
              <span style={{ fontSize: '14px', color: '#666' }}>
                AI is analyzing your question...
              </span>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Section */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button
          onClick={handleVoiceCall}
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: isCallActive 
              ? 'linear-gradient(45deg, #F44336, #FF5722)'
              : 'linear-gradient(45deg, #4CAF50, #66BB6A)',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(76, 175, 80, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
          }}
        >
          {isCallActive ? <PhoneOff size={22} color="white" /> : <Phone size={22} color="white" />}
        </button>
        
        <input
          type="text"
          placeholder="Ask me about farming, weather, crops, or diseases..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          style={{
            flex: 1,
            padding: '16px 20px',
            borderRadius: '24px',
            border: '2px solid #E0E0E0',
            fontSize: '14px',
            outline: 'none',
            transition: 'border-color 0.2s ease',
            fontFamily: 'inherit'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#4CAF50';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = '#E0E0E0';
          }}
        />
        
        <button
          onClick={handleSendMessage}
          disabled={!inputText.trim()}
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            backgroundColor: inputText.trim() ? '#4CAF50' : '#E0E0E0',
            border: 'none',
            cursor: inputText.trim() ? 'pointer' : 'not-allowed',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s ease',
            boxShadow: inputText.trim() ? '0 4px 12px rgba(76, 175, 80, 0.3)' : 'none'
          }}
          onMouseEnter={(e) => {
            if (inputText.trim()) {
              e.target.style.backgroundColor = '#388E3C';
              e.target.style.transform = 'scale(1.05)';
            }
          }}
          onMouseLeave={(e) => {
            if (inputText.trim()) {
              e.target.style.backgroundColor = '#4CAF50';
              e.target.style.transform = 'scale(1)';
            }
          }}
        >
          <Send size={22} color={inputText.trim() ? 'white' : '#999'} />
        </button>
      </div>

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          div::-webkit-scrollbar {
            width: 6px;
          }
          
          div::-webkit-scrollbar-thumb {
            background-color: #4CAF50;
            border-radius: 3px;
          }
          
          div::-webkit-scrollbar-thumb:hover {
            background-color: #388E3C;
          }
        `}
      </style>
    </div>
  );
};

export default Chatbot;