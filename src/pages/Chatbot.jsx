import React, { useState, useRef, useEffect } from 'react';
import {
  MessageCircle,
  Send,
  Mic,
  MicOff,
  Loader2,
  AlertCircle,
  User,
  Bot,
  Volume2,
  VolumeX
} from 'lucide-react';

// Use import.meta.env to load environment variables securely
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Namaste! I'm your AI farming assistant. Ask me about crop care, diseases, weather, or farming techniques. You can type or use voice! How can I help you today? / നമസ്കാരം! ഞാൻ നിങ്ങളുടെ AI കാർഷിക സഹായിയാണ്. വിള പരിപാലനം, രോഗങ്ങൾ, കാലാവസ്ഥ എന്നിവയെക്കുറിച്ച് ചോദിക്കാം!",
      sender: 'bot',
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechRecognition, setSpeechRecognition] = useState(null);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [voiceError, setVoiceError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const speechSynthesisRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initialize Speech Recognition
  useEffect(() => {
    const initializeSpeechRecognition = () => {
      try {
        // Check for browser support
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        
        if (!SpeechRecognition) {
          setVoiceError('Speech recognition not supported in this browser. Please use Chrome, Edge, or Safari.');
          setSpeechSupported(false);
          return;
        }

        const recognition = new SpeechRecognition();
        
        // Configure recognition
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'ml-IN'; // Malayalam (India)
        recognition.maxAlternatives = 1;

        // Event handlers
        recognition.onstart = () => {
          console.log('🎤 Speech recognition started');
          setIsListening(true);
          setVoiceError(null);
        };

        recognition.onend = () => {
          console.log('🎤 Speech recognition ended');
          setIsListening(false);
        };

        recognition.onerror = (event) => {
          console.error('❌ Speech recognition error:', event.error);
          setIsListening(false);
          
          let errorMessage = 'Voice recognition error occurred.';
          switch (event.error) {
            case 'not-allowed':
              errorMessage = 'Microphone access denied. Please allow microphone access and try again.';
              break;
            case 'no-speech':
              errorMessage = 'No speech detected. Please try again.';
              break;
            case 'network':
              errorMessage = 'Network error. Please check your internet connection.';
              break;
            case 'audio-capture':
              errorMessage = 'Microphone not found or not working.';
              break;
            case 'aborted':
              errorMessage = 'Speech recognition aborted.';
              break;
          }
          setVoiceError(errorMessage);
        };

        recognition.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          console.log('🗣️ Speech recognized:', transcript);
          
          if (transcript.trim()) {
            // Add user message
            const userMessage = {
              id: Date.now(),
              text: transcript,
              sender: 'user',
              timestamp: new Date().toLocaleTimeString(),
              isVoice: true
            };
            setMessages(prev => [...prev, userMessage]);
            
            // Process with Gemini and speak response
            handleVoiceResponse(transcript);
          }
        };

        setSpeechRecognition(recognition);
        setSpeechSupported(true);
        console.log('✅ Speech recognition initialized');
      } catch (error) {
        console.error('❌ Failed to initialize speech recognition:', error);
        setVoiceError('Failed to initialize speech recognition: ' + error.message);
        setSpeechSupported(false);
      }
    };

    initializeSpeechRecognition();

    // Initialize Speech Synthesis
    if ('speechSynthesis' in window) {
      speechSynthesisRef.current = window.speechSynthesis;
      console.log('✅ Speech synthesis initialized');
    } else {
      console.warn('⚠️ Speech synthesis not supported');
    }

    return () => {
      // Cleanup
      if (speechRecognition) {
        try {
          speechRecognition.abort();
        } catch (error) {
          console.error('Error stopping speech recognition:', error);
        }
      }
      
      if (speechSynthesisRef.current) {
        speechSynthesisRef.current.cancel();
      }
    };
  }, []);

  const startListening = () => {
    if (!speechRecognition || !speechSupported) {
      setVoiceError('Speech recognition not available');
      return;
    }

    try {
      // Stop any ongoing speech synthesis
      if (speechSynthesisRef.current) {
        speechSynthesisRef.current.cancel();
        setIsSpeaking(false);
      }

      speechRecognition.start();
      setVoiceError(null);
    } catch (error) {
      console.error('❌ Error starting speech recognition:', error);
      setVoiceError('Failed to start voice recognition: ' + error.message);
    }
  };

  const stopListening = () => {
    if (speechRecognition && isListening) {
      speechRecognition.stop();
    }
  };

  const speakText = (text, language = 'ml-IN') => {
    if (!speechSynthesisRef.current) {
      console.warn('⚠️ Speech synthesis not available');
      return;
    }

    try {
      // Cancel any ongoing speech
      speechSynthesisRef.current.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language;
      utterance.rate = 0.8;
      utterance.pitch = 1;
      utterance.volume = 1;

      utterance.onstart = () => {
        setIsSpeaking(true);
        console.log('🔊 Speech synthesis started');
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        console.log('🔊 Speech synthesis ended');
      };

      utterance.onerror = (event) => {
        setIsSpeaking(false);
        console.error('❌ Speech synthesis error:', event.error);
      };

      // Get available voices and prioritize Malayalam
      const voices = speechSynthesisRef.current.getVoices();
      const malayalamVoice = voices.find(voice => 
        voice.lang.startsWith('ml') || 
        voice.lang.includes('IN') ||
        voice.name.toLowerCase().includes('malayalam')
      );
      
      if (malayalamVoice) {
        utterance.voice = malayalamVoice;
        console.log('🗣️ Using Malayalam voice:', malayalamVoice.name);
      } else {
        // Fallback to Hindi or English voice for better pronunciation
        const hindiVoice = voices.find(voice => voice.lang.startsWith('hi'));
        const englishIndianVoice = voices.find(voice => voice.lang === 'en-IN');
        
        if (hindiVoice) {
          utterance.voice = hindiVoice;
        } else if (englishIndianVoice) {
          utterance.voice = englishIndianVoice;
        }
      }

      speechSynthesisRef.current.speak(utterance);
    } catch (error) {
      console.error('❌ Error in speech synthesis:', error);
      setIsSpeaking(false);
    }
  };

  const stopSpeaking = () => {
    if (speechSynthesisRef.current) {
      speechSynthesisRef.current.cancel();
      setIsSpeaking(false);
    }
  };

  const callGeminiAPI = async (prompt) => {
    if (!GEMINI_API_KEY || GEMINI_API_KEY === 'your-gemini-key-here') {
      return "Demo Mode: Add your Gemini API key for full AI responses.\n\nFor now, here's a demo response: Rice cultivation requires well-prepared fields with proper water management. Plant during monsoon season for best results. / നെൽകൃഷിക്ക് നല്ല തയ്യാറായ വയലുകളും ശരിയായ ജല പരിപാലനവും ആവശ്യമാണ്.";
    }

    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ 
            parts: [{ 
              text: `You are an expert AI farming assistant for Kerala farmers. The user has asked via voice input, so respond primarily in Malayalam with some English terms. Keep responses conversational and natural for voice interaction. The farmer asks: "${prompt}". 

              Provide practical advice for:
              - Crop cultivation (rice/നെൽ, coconut/തെങ്ങ്, pepper/കുരുമുളക്, rubber/റബ്ബർ)
              - Weather considerations for Kerala climate
              - Pest and disease management
              - Soil health and fertilizers
              - Market prices and trends
              - Seasonal farming calendar

              Format your response to be easy to understand when spoken aloud. Use simple sentences and natural Malayalam expressions. Start with a brief greeting or acknowledgment.` 
            }] 
          }],
          generationConfig: {
            temperature: 0.8,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          },
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || `HTTP ${response.status}`);
      }

      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't generate a response. / ക്ഷമിക്കണം, ഉത്തരം തയ്യാറാക്കാൻ കഴിഞ്ഞില്ല.";
    } catch (error) {
      console.error('❌ Gemini API error:', error);
      return `Sorry, there was an error connecting to the AI service. / AI സേവനവുമായി ബന്ധപ്പെടുന്നതിൽ പിശക് സംഭവിച്ചു: ${error.message}`;
    }
  };

  const handleVoiceResponse = async (userInput) => {
    setIsTyping(true);
    setIsLoading(true);
    
    try {
      const aiResponse = await callGeminiAPI(userInput);
      const botMessage = {
        id: Date.now() + 1,
        text: aiResponse,
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString(),
        isVoiceResponse: true
      };
      setMessages(prev => [...prev, botMessage]);
      
      // Speak the response
      speakText(aiResponse, 'ml-IN');
    } catch (error) {
      console.error('❌ Error handling voice response:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: "Sorry, I encountered an error processing your request. / നിങ്ങളുടെ അഭ്യർത്ഥന പ്രോസസ്സ് ചെയ്യുന്നതിൽ പിശക് സംഭവിച്ചു.",
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, errorMessage]);
      speakText(errorMessage.text, 'ml-IN');
    } finally {
      setIsTyping(false);
      setIsLoading(false);
    }
  };

  const handleTextResponse = async (userInput) => {
    setIsTyping(true);
    setIsLoading(true);
    
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ 
            parts: [{ 
              text: `You are an expert AI farming assistant for Kerala farmers. Respond in a helpful, friendly manner mixing English and Malayalam naturally. The farmer asks: "${userInput}". Provide practical advice for:
              - Crop cultivation (rice/നെൽ, coconut/തെങ്ങ്, pepper/കുരുമുളക്, rubber/റബ്ബർ)
              - Weather considerations for Kerala climate
              - Pest and disease management
              - Soil health and fertilizers
              - Market prices and trends
              - Seasonal farming calendar
              Keep responses practical, region-specific, and actionable. Use both languages appropriately for better understanding.` 
            }] 
          }],
          generationConfig: {
            temperature: 0.8,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't generate a response.";
      
      const botMessage = {
        id: Date.now() + 1,
        text: aiResponse,
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('❌ Error handling text response:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: "Sorry, I encountered an error processing your request. Please try again.",
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
      setIsLoading(false);
    }
  };
  
  const handleSendMessage = async () => {
    if (!inputText.trim()) return;
    
    const userMessage = {
      id: Date.now(),
      text: inputText,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString()
    };
    
    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputText;
    setInputText('');
    
    // Handle text response (no voice output for text input)
    if (GEMINI_API_KEY && GEMINI_API_KEY !== 'your-gemini-key-here') {
      await handleTextResponse(currentInput);
    } else {
      // Demo response
      const demoResponse = {
        id: Date.now() + 1,
        text: "Demo Mode: Add your Gemini API key for full AI responses.\n\nFor now, here's a demo response: Rice cultivation requires well-prepared fields with proper water management. Plant during monsoon season for best results. / നെൽകൃഷിക്ക് നല്ല തയ്യാറായ വയലുകളും ശരിയായ ജല പരിപാലനവും ആവശ്യമാണ്.",
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, demoResponse]);
    }
  };

  const quickQuestions = [
    "How to grow rice? / നെൽകൃഷി എങ്ങനെ?",
    "Coconut diseases / തെങ്ങിന്റെ രോഗങ്ങൾ",
    "Weather today / ഇന്നത്തെ കാലാവസ്ഥ",
    "Pest control / കീട നിയന്ത്രണം"
  ];

  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      maxWidth: '600px',
      margin: '0 auto',
      backgroundColor: '#f7f9fc',
      boxSizing: 'border-box',
    },
    header: {
      textAlign: 'center',
      padding: '16px',
      borderBottom: '1px solid #e0e0e0',
      backgroundColor: 'white',
      flexShrink: 0,
    },
    avatar: {
      width: '56px',
      height: '56px',
      margin: '0 auto 8px',
      background: 'linear-gradient(135deg, #4caf50, #2196f3)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
    },
    title: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#333',
      margin: '0 0 4px 0'
    },
    subtitle: {
      fontSize: '12px',
      color: '#666',
      margin: 0
    },
    mainContent: {
      flex: 1,
      overflowY: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      padding: '0 16px',
    },
    alertsAndQuickQuestions: {
      paddingTop: '12px',
      flexShrink: 0,
    },
    alertBox: {
      padding: '8px 12px',
      marginBottom: '8px',
      borderRadius: '4px',
      fontSize: '12px',
      display: 'flex',
      alignItems: 'center'
    },
    warningAlert: {
      backgroundColor: '#fff3cd',
      borderLeft: '4px solid #ffc107',
      color: '#856404'
    },
    errorAlert: {
      backgroundColor: '#f8d7da',
      borderLeft: '4px solid #dc3545',
      color: '#721c24'
    },
    successAlert: {
      backgroundColor: '#d4edda',
      borderLeft: '4px solid #28a745',
      color: '#155724'
    },
    infoAlert: {
      backgroundColor: '#d1ecf1',
      borderLeft: '4px solid #17a2b8',
      color: '#0c5460'
    },
    quickQuestionsContainer: {
      marginBottom: '12px'
    },
    quickQuestionsTitle: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#555',
      marginBottom: '8px'
    },
    quickQuestionsGrid: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px'
    },
    quickQuestionButton: {
      padding: '6px 12px',
      fontSize: '12px',
      backgroundColor: 'white',
      border: '1px solid #ddd',
      borderRadius: '20px',
      cursor: 'pointer',
      transition: 'all 0.2s',
    },
    messagesContainer: {
      flex: 1,
      overflowY: 'auto',
      padding: '8px',
    },
    messageWrapper: {
      display: 'flex',
      marginBottom: '12px'
    },
    userMessageWrapper: {
      justifyContent: 'flex-end'
    },
    botMessageWrapper: {
      justifyContent: 'flex-start'
    },
    messageContent: {
      display: 'flex',
      alignItems: 'flex-start',
      maxWidth: '85%'
    },
    userMessageContent: {
      flexDirection: 'row-reverse'
    },
    messageAvatar: {
      width: '32px',
      height: '32px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '14px',
      flexShrink: 0,
    },
    botAvatar: {
      background: 'linear-gradient(135deg, #4caf50, #2196f3)',
      marginRight: '8px'
    },
    userAvatar: {
      background: 'linear-gradient(135deg, #9c27b0, #e91e63)',
      marginLeft: '8px'
    },
    messageBubble: {
      padding: '12px 16px',
      borderRadius: '16px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      maxWidth: '100%'
    },
    botBubble: {
      backgroundColor: 'white',
      color: '#333',
      border: '1px solid #e0e0e0'
    },
    userBubble: {
      background: 'linear-gradient(135deg, #2196f3, #9c27b0)',
      color: 'white'
    },
    voiceBubble: {
      border: '2px solid #4caf50'
    },
    voiceResponseBubble: {
      border: '2px solid #ff9800'
    },
    messageText: {
      whiteSpace: 'pre-wrap',
      fontSize: '14px',
      lineHeight: '1.4',
      margin: 0
    },
    messageFooter: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: '8px',
      fontSize: '11px',
      opacity: 0.7
    },
    voiceIndicator: {
      display: 'flex',
      alignItems: 'center',
      marginLeft: '8px'
    },
    typingIndicator: {
      display: 'flex',
      alignItems: 'center',
      color: '#666',
      fontSize: '14px'
    },
    inputContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      backgroundColor: 'white',
      padding: '12px',
      borderTop: '1px solid #e0e0e0',
      boxShadow: '0 -4px 12px rgba(0,0,0,0.05)',
      flexShrink: 0,
    },
    voiceButton: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      cursor: 'pointer',
      transition: 'all 0.2s',
      flexShrink: 0,
    },
    voiceButtonListening: {
      backgroundColor: '#f44336',
      animation: 'pulse 1.5s infinite'
    },
    voiceButtonReady: {
      backgroundColor: '#4caf50'
    },
    voiceButtonDisabled: {
      backgroundColor: '#ccc',
      cursor: 'not-allowed'
    },
    speakerButton: {
      width: '36px',
      height: '36px',
      borderRadius: '50%',
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      cursor: 'pointer',
      transition: 'all 0.2s',
      flexShrink: 0,
    },
    speakerButtonActive: {
      backgroundColor: '#ff9800',
      animation: 'pulse 1.5s infinite'
    },
    speakerButtonInactive: {
      backgroundColor: '#666'
    },
    textInput: {
      flex: 1,
      border: '1px solid #ccc',
      outline: 'none',
      padding: '8px 12px',
      fontSize: '14px',
      borderRadius: '20px',
      transition: 'border-color 0.2s',
    },
    sendButton: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      border: 'none',
      background: 'linear-gradient(135deg, #4caf50, #2196f3)',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'all 0.2s',
      flexShrink: 0,
    },
    sendButtonDisabled: {
      opacity: 0.5,
      cursor: 'not-allowed'
    },
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.avatar}>
          <MessageCircle size={28} />
        </div>
        <h1 style={styles.title}>
          AI Farming Assistant / AI കാർഷിക സഹായി
        </h1>
        <p style={styles.subtitle}>
          Voice & Text • Malayalam & English • Powered by AI
        </p>
      </div>

      <div style={styles.mainContent}>
        {/* Alerts and Status */}
        <div style={styles.alertsAndQuickQuestions}>
          {(!GEMINI_API_KEY || GEMINI_API_KEY === 'your-gemini-key-here') && (
            <div style={{...styles.alertBox, ...styles.warningAlert}}>
              <AlertCircle size={14} style={{marginRight: '8px'}} />
              Demo Mode: Add your Gemini API key for full AI responses
            </div>
          )}

          {!speechSupported && (
            <div style={{...styles.alertBox, ...styles.errorAlert}}>
              <AlertCircle size={14} style={{marginRight: '8px'}} />
              Voice input not supported. Please use Chrome, Edge, or Safari for voice features.
            </div>
          )}

          {voiceError && (
            <div style={{...styles.alertBox, ...styles.errorAlert}}>
              <AlertCircle size={14} style={{marginRight: '8px'}} />
              {voiceError}
            </div>
          )}

          {speechSupported && !voiceError && (
            <div style={{...styles.alertBox, ...styles.successAlert}}>
              <Mic size={14} style={{marginRight: '8px'}} />
              Voice input ready • Click mic to speak in Malayalam / മലയാളത്തിൽ സംസാരിക്കാൻ മൈക്ക് ക്ലിക്ക് ചെയ്യുക
            </div>
          )}

          {isListening && (
            <div style={{...styles.alertBox, ...styles.infoAlert}}>
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: '#f44336',
                marginRight: '8px',
                animation: 'pulse 1s infinite'
              }} />
              Listening... Speak now / കേൾക്കുന്നു... ഇപ്പോൾ സംസാരിക്കുക
            </div>
          )}

          {isSpeaking && (
            <div style={{...styles.alertBox, ...styles.infoAlert}}>
              <Volume2 size={14} style={{marginRight: '8px'}} />
              Speaking response / ഉത്തരം പറയുന്നു
            </div>
          )}

          <div style={styles.quickQuestionsContainer}>
            <p style={styles.quickQuestionsTitle}>Quick Questions:</p>
            <div style={styles.quickQuestionsGrid}>
              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInputText(question)}
                  style={styles.quickQuestionButton}
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Messages Container */}
        <div style={styles.messagesContainer}>
          {messages.map((message) => (
            <div
              key={message.id}
              style={{
                ...styles.messageWrapper,
                ...(message.sender === 'user' ? styles.userMessageWrapper : styles.botMessageWrapper)
              }}
            >
              <div style={{
                ...styles.messageContent,
                ...(message.sender === 'user' ? styles.userMessageContent : {})
              }}>
                <div style={{
                  ...styles.messageAvatar,
                  ...(message.sender === 'bot' ? styles.botAvatar : styles.userAvatar)
                }}>
                  {message.sender === 'bot' ? <Bot size={16} /> : <User size={16} />}
                </div>
                
                <div style={{
                  ...styles.messageBubble,
                  ...(message.sender === 'bot' ? styles.botBubble : styles.userBubble),
                  ...(message.isVoice ? styles.voiceBubble : {}),
                  ...(message.isVoiceResponse ? styles.voiceResponseBubble : {})
                }}>
                  <div style={styles.messageText}>{message.text}</div>
                  <div style={styles.messageFooter}>
                    <span>{message.timestamp}</span>
                    {message.isVoice && (
                      <div style={styles.voiceIndicator}>
                        <Mic size={12} />
                        <span style={{marginLeft: '4px'}}>Voice Input</span>
                      </div>
                    )}
                    {message.isVoiceResponse && (
                      <div style={styles.voiceIndicator}>
                        <Volume2 size={12} />
                        <span style={{marginLeft: '4px'}}>Voice Response</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div style={styles.messageWrapper}>
              <div style={styles.messageContent}>
                <div style={{...styles.messageAvatar, ...styles.botAvatar}}>
                  <Bot size={16} />
                </div>
                <div style={{...styles.messageBubble, ...styles.botBubble}}>
                  <div style={styles.typingIndicator}>
                    <Loader2 size={16} style={{animation: 'spin 1s linear infinite', marginRight: '8px'}} />
                    AI is thinking... / AI ചിന്തിക്കുന്നു...
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Section */}
      <div style={styles.inputContainer}>
        <button
          onClick={isListening ? stopListening : startListening}
          disabled={!speechSupported}
          style={{
            ...styles.voiceButton,
            ...(isListening ? styles.voiceButtonListening : 
               !speechSupported ? styles.voiceButtonDisabled : 
               styles.voiceButtonReady)
          }}
          title={
            !speechSupported ? "Voice input not supported" : 
            isListening ? "Stop listening" : "Start voice input"
          }
        >
          {isListening ? <MicOff size={20} /> : <Mic size={20} />}
        </button>

        <button
          onClick={isSpeaking ? stopSpeaking : null}
          disabled={!isSpeaking}
          style={{
            ...styles.speakerButton,
            ...(isSpeaking ? styles.speakerButtonActive : styles.speakerButtonInactive)
          }}
          title={isSpeaking ? "Stop speaking" : "Speaker status"}
        >
          {isSpeaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
        
        <input
          type="text"
          placeholder="Type your farming question... / കാർഷിക ചോദ്യം ടൈപ്പ് ചെയ്യൂ..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          style={styles.textInput}
          disabled={isLoading}
        />
        
        <button
          onClick={handleSendMessage}
          disabled={!inputText.trim() || isLoading}
          style={{
            ...styles.sendButton,
            ...(!inputText.trim() || isLoading ? styles.sendButtonDisabled : {})
          }}
        >
          {isLoading ? <Loader2 size={20} style={{animation: 'spin 1s linear infinite'}} /> : <Send size={20} />}
        </button>
      </div>

      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          
          @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.1); opacity: 0.7; }
          }
          
          .voice-button:hover:not(:disabled) {
            transform: scale(1.05);
          }
          
          .message-bubble {
            transition: all 0.2s ease;
          }
        `}
      </style>
    </div>
  );
};

export default Chatbot;