import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box } from '@mui/material';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Profile from './pages/Profile';
import CropHealth from './pages/CropHealth';
import Recommendations from './pages/Recommendations';
import Chatbot from './pages/Chatbot';
import Market from './pages/Market';
import Weather from './pages/Weather';
import Community from './pages/Community';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2E7D32', // Green for agriculture
      light: '#4CAF50',
      dark: '#1B5E20',
    },
    secondary: {
      main: '#FF8F00', // Orange accent
      light: '#FFB74D',
      dark: '#E65100',
    },
    background: {
      default: '#F5F5F5',
      paper: '#FFFFFF',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 12,
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ pb: 8, minHeight: '100vh', bgcolor: 'background.default' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/crop-health" element={<CropHealth />} />
            <Route path="/recommendations" element={<Recommendations />} />
            <Route path="/chatbot" element={<Chatbot />} />
            <Route path="/market" element={<Market />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/community" element={<Community />} />
          </Routes>
          <Navbar />
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;