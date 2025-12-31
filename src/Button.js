import React from 'react';

function Button({ onClick, children, variant = 'default' }) {
  return (
    <button 
      onClick={onClick} 
      className={`btn btn-${variant}`}
      style={{
        padding: '10px 15px',
        margin: '5px',
        fontSize: '16px',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        backgroundColor: variant === 'reset' ? '#ff6b6b' : variant === 'increment' ? '#51cf66' : '#74c0fc',
        color: 'white',
        transition: 'all 0.2s ease'
      }}
      onMouseOver={(e) => e.target.style.opacity = '0.8'}
      onMouseOut={(e) => e.target.style.opacity = '1'}
    >
      {children}
    </button>
  );
}

export default Button;