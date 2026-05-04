import { useState } from 'react';
import './App.css';
import HeroSection from './components/HeroSection';
import EarlyAccessForm from './components/EarlyAccessForm';

function App() {
  const [view, setView] = useState('hero'); // 'hero' | 'form'

  return (
    <div className="app-container">
      <div className="tech-grid"></div>
      
      {view === 'hero' ? (
        <HeroSection onEnter={() => setView('form')} />
      ) : (
        <EarlyAccessForm onBack={() => setView('hero')} />
      )}
    </div>
  );
}

export default App;
