import React from 'react';

function CounterDisplay({ count }) {
  const getCountColor = () => {
    if (count > 0) return '#51cf66';
    if (count < 0) return '#ff6b6b';
    return '#495057';
  };

  const getCountMessage = () => {
    if (count === 0) return 'Zero';
    if (count > 0) return 'Positive';
    return 'Negative';
  };

  return (
    <div className="counter-display" style={{
      textAlign: 'center',
      padding: '20px',
      margin: '20px auto',
      border: '2px solid #e9ecef',
      borderRadius: '10px',
      backgroundColor: '#f8f9fa',
      maxWidth: '400px',
      display: 'block'
    }}>
      <h2 style={{ 
        color: getCountColor(),
        fontSize: '48px',
        margin: '10px 0',
        fontWeight: 'bold'
      }}>
        {count}
      </h2>
      <p style={{
        fontSize: '18px',
        color: '#6c757d',
        margin: '10px 0'
      }}>
        Current count: {count} ({getCountMessage()})
      </p>
      {count !== 0 && (
        <p style={{
          fontSize: '14px',
          color: '#adb5bd',
          fontStyle: 'italic'
        }}>
          {Math.abs(count)} step{Math.abs(count) !== 1 ? 's' : ''} from zero
        </p>
      )}
    </div>
  );
}

export default CounterDisplay;