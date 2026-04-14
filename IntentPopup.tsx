import React from 'react';

interface IntentPopupProps {
  onSelection: (destination: string) => void;
}

const IntentPopup: React.FC<IntentPopupProps> = ({ onSelection }) => {
  return (
    <div style={{
      position: 'fixed',
      top: '0',
      left: '0',
      width: '100%',
      backgroundColor: '#002147',
      borderBottom: '3px solid #FFD700',
      boxShadow: '0px 4px 15px rgba(0,0,0,0.4)',
      zIndex: 2000,
      padding: '12px 10px',
      boxSizing: 'border-box'
    }}>
      <button 
        onClick={() => onSelection('Just Browsing')}
        style={{
          position: 'absolute',
          right: '10px',
          top: '5px',
          background: 'none',
          border: 'none',
          color: '#FFD700',
          fontSize: '20px',
          cursor: 'pointer'
        }}
      >
        ×
      </button>

      <p style={{ 
        color: 'white', 
        margin: '0 0 10px 0', 
        fontSize: '14px', 
        textAlign: 'center',
        fontFamily: 'Arial, sans-serif'
      }}>
        Where are you heading?
      </p>
      
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '10px',
        flexWrap: 'wrap' 
      }}>
        <button onClick={() => onSelection('Cafeteria')} style={btnStyle}>Cafeteria</button>
        <button onClick={() => onSelection('Junior Overhang')} style={btnStyle}>Junior</button>
        <button onClick={() => onSelection('Soph Overhang')} style={btnStyle}>Soph</button>
      </div>
    </div>
  );
};

const btnStyle = {
  backgroundColor: '#FFD700',
  color: '#002147',
  border: 'none',
  padding: '6px 12px',
  borderRadius: '5px',
  fontWeight: 'bold',
  fontSize: '12px',
  cursor: 'pointer'
};

export default IntentPopup;