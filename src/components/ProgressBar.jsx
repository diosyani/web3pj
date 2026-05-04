import React from 'react';
import './ProgressBar.css';

export default function ProgressBar({ currentStep, totalSteps }) {
  // If we are at step 1, progress is 0. If at step 5, progress is 100%.
  const progressPercent = ((currentStep - 1) / (totalSteps - 1)) * 100;
  
  return (
    <div className="progress-wrapper">
      <div className="progress-track">
        <div 
          className="progress-fill glow-effect-bar" 
          style={{ width: `${Math.max(0, Math.min(100, progressPercent))}%` }}
        ></div>
      </div>
      <div className="step-indicators">
        {Array.from({ length: totalSteps }).map((_, i) => {
          const stepNum = i + 1;
          const isActive = stepNum === currentStep;
          const isCompleted = stepNum < currentStep;
          return (
            <div 
              key={stepNum} 
              className={`step-dot ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
            >
              {isCompleted ? '✓' : stepNum}
            </div>
          );
        })}
      </div>
    </div>
  );
}
