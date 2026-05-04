import React, { useState } from 'react';
import './EarlyAccessForm.css';
import ProgressBar from './ProgressBar';

const TWEET_REGEX = /^https:\/\/(twitter|x)\.com\/[A-Za-z0-9_]+\/status\/[0-9]+(\?.*)?$/;
const EVM_REGEX = /^0x[a-fA-F0-9]{40}$/;

export default function EarlyAccessForm({ onBack }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [tweetLink, setTweetLink] = useState('');
  const [quoteLink, setQuoteLink] = useState('');
  const [wallet, setWallet] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Ganti dengan URL Google Apps Script Anda nanti
  const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL || '';

  // Task States
  const [step1Clicked, setStep1Clicked] = useState(false);
  const [step2Clicked, setStep2Clicked] = useState(false);
  const [step2Checked, setStep2Checked] = useState(false);

  const handleNext = () => {
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps([...completedSteps, currentStep]);
    }
    setCurrentStep(prev => prev + 1);
  };

  const handleFinish = async () => {
    setIsSubmitting(true);
    
    try {
      if (!GOOGLE_SCRIPT_URL) {
        // Jika URL belum disetel, maka gunakan simulasi delay
        console.warn('Google Script URL is missing! Simulating request...');
        await new Promise(resolve => setTimeout(resolve, 1500));
      } else {
        const formData = new FormData();
        formData.append('tweetLink', tweetLink);
        formData.append('quoteLink', quoteLink);
        formData.append('wallet', wallet);
        formData.append('timestamp', new Date().toISOString());

        await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          body: formData,
          mode: 'no-cors' // Membiarkan request POST berhasil lewat tanpa terblokir CORS
        });
      }
      setIsSuccess(true);
    } catch (error) {
      console.error('Error submitting form', error);
      alert('Failed to submit form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    const shortWallet = `${wallet.slice(0, 6)}...${wallet.slice(-4)}`;
    return (
      <div className="form-container">
        <div className="success-panel main-glass fade-in">
          <div className="success-hologram">
            <div className="holo-ring"></div>
            <div className="holo-ring reverse"></div>
            <div className="holo-check">✓</div>
          </div>
          <h2 className="success-title">
            <span className="text-solid">ACCESS</span> <span className="text-gradient">GRANTED</span>
          </h2>
          <div className="wallet-badge glow-badge">
            <span className="badge-label">TARGET WALLET:</span> {shortWallet}
          </div>
          <p className="success-desc">Your spot is secured. Welcome to the SLOYARD syndicate. The future is ours to build.</p>
          <div className="success-actions">
            <a href="https://x.com/SloyardNFT" target="_blank" rel="noreferrer" className="cta-button">
              <span className="btn-text">Join Community</span>
              <span className="btn-icon">→</span>
              <div className="btn-scanline"></div>
            </a>
            <button className="back-link outline-hover" onClick={onBack}>&larr; Return to Base</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="form-container">
      <div className="form-panel glass-panel slide-up">
        <button className="back-link" onClick={onBack}>&larr; Return</button>
        
        <div className="form-header">
          <h2 className="text-gradient">Secure Your Spot</h2>
          <p>Complete all tasks to gain early access.</p>
        </div>

        <ProgressBar currentStep={currentStep} totalSteps={5} />
        
        <div className="step-content">
          {currentStep === 1 && (
             <div className="step-card fade-in">
               <h3>Step 1: Follow Us on Twitter</h3>
               <p>Stay up to date with the future of digital ownership.</p>
               <a href="https://x.com/SloyardNFT" target="_blank" rel="noreferrer" 
                  className="social-btn blue-neon" onClick={() => setStep1Clicked(true)}>
                 Follow @SLOYARD
               </a>
               <button className="action-btn" disabled={!step1Clicked} onClick={handleNext}>Next Step</button>
             </div>
          )}

          {currentStep === 2 && (
             <div className="step-card fade-in">
               <h3>Step 2: Retweet & Like</h3>
               <p>Spread the word to secure your spot.</p>
               <a href="https://x.com/SloyardNFT" target="_blank" rel="noreferrer" 
                  className="social-btn yellow-neon" onClick={() => setStep2Clicked(true)}>
                 Retweet & Like
               </a>
               <div className="checkbox-wrap">
                 <label className={`custom-checkbox ${!step2Clicked ? 'disabled' : ''}`}>
                   <input type="checkbox" checked={step2Checked} 
                     onChange={(e) => setStep2Checked(e.target.checked)} 
                     disabled={!step2Clicked} />
                   <span className="checkmark"></span>
                   I have completed this task
                 </label>
               </div>
               <button className="action-btn" disabled={!step2Checked} onClick={handleNext}>Next Step</button>
             </div>
          )}

          {currentStep === 3 && (
             <div className="step-card fade-in">
               <h3>Step 3: Submit Tweet Link</h3>
               <p>Provide the link to the tweet you just liked/retweeted (or any SLOYARD tweet).</p>
               <input type="text" placeholder="https://twitter.com/username/status/123" 
                 value={tweetLink} onChange={e => setTweetLink(e.target.value)}
                 className={`input-field ${tweetLink ? (TWEET_REGEX.test(tweetLink) ? 'valid' : 'invalid') : ''}`} />
               <div className="error-container">
                 {tweetLink && !TWEET_REGEX.test(tweetLink) && <span className="error-text">Invalid Tweet URL.</span>}
               </div>
               <button className="action-btn" disabled={!TWEET_REGEX.test(tweetLink)} onClick={handleNext}>Next Step</button>
             </div>
          )}

          {currentStep === 4 && (
             <div className="step-card fade-in">
               <h3>Step 4: Quote Tweet Link</h3>
               <p>Provide the link to your Quote Tweet about SLOYARD.</p>
               <input type="text" placeholder="https://twitter.com/username/status/123" 
                 value={quoteLink} onChange={e => setQuoteLink(e.target.value)}
                 className={`input-field ${quoteLink ? (TWEET_REGEX.test(quoteLink) ? 'valid' : 'invalid') : ''}`} />
               <div className="error-container">
                 {quoteLink && !TWEET_REGEX.test(quoteLink) && <span className="error-text">Invalid Quote Tweet URL.</span>}
               </div>
               <button className="action-btn" disabled={!TWEET_REGEX.test(quoteLink)} onClick={handleNext}>Next Step</button>
             </div>
          )}

          {currentStep === 5 && (
             <div className="step-card fade-in">
               <h3>Step 5: EVM Wallet Address</h3>
               <p>Enter your Ethereum compatible wallet address for the whitelist.</p>
               <input type="text" placeholder="0x..." 
                 value={wallet} onChange={e => setWallet(e.target.value)}
                 className={`input-field ${wallet ? (EVM_REGEX.test(wallet) ? 'valid' : 'invalid') : ''}`} />
               <div className="error-container">
                 {wallet && !EVM_REGEX.test(wallet) && <span className="error-text">Must be a valid 42-character EVM address.</span>}
               </div>
               <button className="action-btn finish-btn" 
                 disabled={!EVM_REGEX.test(wallet) || isSubmitting} 
                 onClick={handleFinish}>
                 {isSubmitting ? 'Verifying Data...' : 'Complete Validation'}
               </button>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}
