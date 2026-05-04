import React from 'react';
import './HeroSection.css';
import logo from '../assets/logo2.png';

export default function HeroSection({ onEnter }) {
  return (
    <div className="hero-container">
      {/* Background layer */}
      <div className="hero-background">
        <div className="grid-overlay"></div>
        <div className="glow-orb primary-orb"></div>
        <div className="glow-orb secondary-orb"></div>
        <div className="glow-orb tertiary-orb"></div>
      </div>

      {/* Floating particles/elements */}
      <div className="particles">
        {[...Array(15)].map((_, i) => (
          <div key={i} className={`particle p-${i + 1}`}></div>
        ))}
      </div>

      <div className="content-wrapper glass-panel main-glass">
        {/* Decorative corner pieces */}
        <div className="corner-decor top-left"></div>
        <div className="corner-decor top-right"></div>
        <div className="corner-decor bottom-left"></div>
        <div className="corner-decor bottom-right"></div>

        <div className="logo-container">
          <div className="logo-glow-rings">
            <div className="ring ring-1"></div>
            <div className="ring ring-2"></div>
            <div className="ring ring-3"></div>
          </div>
          <img src={logo} alt="SLOYARD Logo" className="hero-logo" />
        </div>
        
        <div className="badge-wrapper">
          <span className="premium-badge">V.1 Early Access Edition</span>
        </div>

        <h1 className="hero-title">
          <span className="text-gradient">Enter the Future</span>
          <br />
          <span className="text-solid">of Power to the People</span>
        </h1>
        
        <p className="hero-subtext">We’re keeping it fast, keeping it real, and keeping it accessible. No false promises, just raw art and a community that vibes harder than the rest. Claim your spot in the next generation of value.</p>
        
        <div className="cta-wrapper">
          <button className="cta-button" onClick={onEnter}>
            <span className="btn-text">Get Early Access</span>
            <span className="btn-icon">→</span>
            <div className="btn-scanline"></div>
          </button>
        </div>
        
        <div className="hero-social-links">
          <a href="https://x.com/SloyardNFT" target="_blank" rel="noreferrer" className="social-icon-link">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="x-icon"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 22.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.008 5.961H5.078z"></path></svg>
            <span className="social-text">Follow Updates</span>
          </a>
        </div>
      </div>
    </div>
  );
}
