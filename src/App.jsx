import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PublicWebsite from './pages/PublicWebsite';
import AdminPanel from './pages/AdminPanel';
import { ThemeProvider } from './context/ThemeContext';
import ThemeToggle from './components/ThemeToggle';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ThemeToggle />
        <Routes>
          <Route path="/" element={<PublicWebsite />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
