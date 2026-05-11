import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Explore from './pages/Explore';
import SubmitStartup from './pages/SubmitStartup';
import Analyzer from './pages/Analyzer';
import About from './pages/About';
import './index.css';

function App() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('startup_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Error parsing favorites from localStorage:", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('startup_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (startupId) => {
    setFavorites(prev => 
      prev.includes(startupId) 
        ? prev.filter(id => id !== startupId) 
        : [...prev, startupId]
    );
  };

  return (
    <div className="app-container">
      <Navbar favoritesCount={favorites.length} />
      <main style={{ minHeight: '80vh' }}>
        <Routes>
          <Route path="/" element={<Home favorites={favorites} toggleFavorite={toggleFavorite} />} />
          <Route path="/explore" element={<Explore favorites={favorites} toggleFavorite={toggleFavorite} />} />
          <Route path="/submit" element={<SubmitStartup />} />
          <Route path="/analyzer" element={<Analyzer />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
