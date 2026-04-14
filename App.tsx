import React, { useState, useEffect } from 'react';
import IntentPopup from './IntentPopup';
import { database } from './firebaseConfig';
import { ref, push, serverTimestamp, onValue } from "firebase/database";

const App: React.FC = () => {
  const [showPopup, setShowPopup] = useState(true);
  const [counts, setCounts] = useState({ cafeteria: 0, junior: 0, soph: 0 });

  useEffect(() => {
    const intentRef = ref(database, 'intents');
    
    onValue(intentRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        let caf = 0, jr = 0, so = 0;
        const now = Date.now();
        
        Object.values(data).forEach((entry: any) => {
          if (now - entry.timestamp < 15 * 60 * 1000) {
            if (entry.destination === 'Cafeteria') caf++;
            if (entry.destination === 'Junior Overhang') jr++;
            if (entry.destination === 'Soph Overhang') so++;
          }
        });
        setCounts({ cafeteria: caf, junior: jr, soph: so });
      }
    });
  }, []);

  const handleSelection = (choice: string) => {
    if (choice !== 'Just Browsing') {
      push(ref(database, 'intents'), {
        destination: choice,
        timestamp: serverTimestamp()
      });
    }
    setShowPopup(false);
  };

  const getWaitTime = (count: number) => {
    if (count === 0) return { text: 'No recent reports', color: '#aaa' };
    
    const minTime = Math.floor(count * 2);
    const maxTime = Math.ceil(count * 2.5);
    
    let color = '#00FF00';
    if (maxTime > 15) color = '#ff4444';
    else if (maxTime > 8) color = '#FFD700';

    return { 
      text: `${minTime}-${maxTime} min wait`, 
      color: color 
    };
  };

  return (
    <div style={{ backgroundColor: '#002147', minHeight: '100vh', color: 'white', fontFamily: 'sans-serif' }}>
      {showPopup && <IntentPopup onSelection={handleSelection} />}

      <header style={{ padding: '15px', textAlign: 'center', borderBottom: '2px solid #FFD700' }}>
        <h1 style={{ color: '#FFD700', margin: 0, fontSize: '1.5rem' }}>MHS Traffic Map</h1>
      </header>

      <main style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ 
          position: 'relative', 
          width: '100%', 
          maxWidth: '500px', 
          borderRadius: '15px', 
          overflow: 'hidden', 
          border: '3px solid #FFD700', 
          backgroundColor: '#fff' 
        }}>
          <img 
            src="/map-image.jpg" 
            alt="MHS Map" 
            style={{ width: '100%', display: 'block' }} 
          />

          <div style={{
            position: 'absolute',
            top: '82%', 
            left: '32%',
            width: '14px',
            height: '14px',
            backgroundColor: '#ff4444',
            borderRadius: '50%',
            border: '2px solid white',
            pointerEvents: 'none'
          }} />

          <div style={{
            position: 'absolute',
            top: '39%', 
            left: '48.9%',
            width: '14px',
            height: '14px',
            backgroundColor: '#FFD700',
            borderRadius: '50%',
            border: '2px solid white',
            pointerEvents: 'none'
          }} />

          <div style={{
            position: 'absolute',
            top: '49%', 
            left: '35%',
            width: '14px',
            height: '14px',
            backgroundColor: '#4444ff',
            borderRadius: '50%',
            border: '2px solid white',
            pointerEvents: 'none'
          }} />
        </div>

        <div style={{ width: '100%', maxWidth: '500px', marginTop: '20px' }}>
          <h2 style={{ color: '#FFD700', fontSize: '1.2rem' }}>Live Wait Times (Last 15m)</h2>
          <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: '15px', borderRadius: '10px' }}>
            <p><span style={{color: '#ff4444'}}>●</span> Cafeteria: <span style={{ color: getWaitTime(counts.cafeteria).color }}>{getWaitTime(counts.cafeteria).text}</span></p>
            <p><span style={{color: '#FFD700'}}>●</span> Junior Overhang: <span style={{ color: getWaitTime(counts.junior).color }}>{getWaitTime(counts.junior).text}</span></p>
            <p><span style={{color: '#4444ff'}}>●</span> Soph Overhang: <span style={{ color: getWaitTime(counts.soph).color }}>{getWaitTime(counts.soph).text}</span></p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;