import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Gift, Heart, Sparkles, Quote, Music, Play, Pause } from 'lucide-react';
import './index.css';

const WISHES = [
  "Wishing you a very Happy Birthday, Dr. Maminde! May this year bring you endless joy and success. 🎉",
  "Happy Birthday, Dr. Maminde! Thank you for your incredible inspiration and hard work. 🌟",
  "Cheers to another year of greatness! Have a fantastic birthday filled with wonderful surprises. 🥂",
  "May your special day be filled with love, laughter, and everything you desire. Happy Birthday! 🎂",
  "Sending you warmest wishes on your birthday! Hope it's as amazing as you are. ✨"
];

function App() {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const audioRef = useRef(null);

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(() => {
        const playAudio = () => {
          if (audioRef.current) {
            audioRef.current.play().catch(() => {});
          }
          document.removeEventListener('click', playAudio);
        };
        document.addEventListener('click', playAudio);
      });
    }

    // Trigger initial confetti on load
    setTimeout(triggerConfetti, 500);
  }, []);

  const changeQuote = () => {
    setIsFading(true);
    setTimeout(() => {
      setQuoteIndex((prev) => (prev + 1) % WISHES.length);
      setIsFading(false);
    }, 400); // Wait for fade out
  };

  return (
    <div style={{ position: 'relative', width: '100vw', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <audio ref={audioRef} src="/assets/nastelbom-happy-birthday-495860.mp3" loop autoPlay />
      
      {/* Decorative Background Elements */}
      <div style={{ position: 'absolute', top: '10%', left: '10%', opacity: 0.1 }} className="animate-float delay-100"><Sparkles size={80} color="var(--primary)" /></div>
      <div style={{ position: 'absolute', bottom: '15%', right: '15%', opacity: 0.1 }} className="animate-float delay-300"><Gift size={100} color="var(--secondary)" /></div>
      <div style={{ position: 'absolute', top: '40%', right: '10%', opacity: 0.05 }} className="animate-float delay-500"><Heart size={60} color="var(--primary)" /></div>

      <div className="glass animate-fade-in" style={{
        maxWidth: '800px', width: '100%', padding: '4rem 2rem', borderRadius: '30px', textAlign: 'center', zIndex: 10
      }}>
        <div style={{ marginBottom: '2rem' }} className="animate-float delay-100">
          <Gift size={48} color="var(--primary)" style={{ margin: '0 auto' }} />
        </div>

        <h2 style={{ fontSize: '1.5rem', textTransform: 'uppercase', letterSpacing: '4px', opacity: 0.8, marginBottom: '0.5rem' }}>
          Celebrating You
        </h2>
        
        <h1 className="heading-fancy" style={{ fontSize: '5rem', marginBottom: '1rem' }}>
          Happy Birthday
        </h1>
        
        <h3 style={{ fontSize: '2.5rem', fontWeight: 600, color: 'var(--text-light)', marginBottom: '3rem' }}>
          Dr. Maminde!
        </h3>

        <div style={{ margin: '0 auto 3rem auto', maxWidth: '600px', position: 'relative' }}>
          <Quote size={24} color="var(--primary)" style={{ position: 'absolute', top: '-15px', left: '-20px', opacity: 0.3 }} />
          <p style={{
            fontSize: '1.25rem',
            lineHeight: 1.8,
            color: 'var(--text-muted)',
            minHeight: '80px',
            transition: 'opacity 0.4s ease',
            opacity: isFading ? 0 : 1
          }}>
            {WISHES[quoteIndex]}
          </p>
          <Quote size={24} color="var(--primary)" style={{ position: 'absolute', bottom: '-15px', right: '-20px', opacity: 0.3, transform: 'rotate(180deg)' }} />
          
          <button 
            onClick={changeQuote}
            style={{
              marginTop: '1.5rem',
              background: 'transparent',
              border: '1px solid var(--primary)',
              color: 'var(--primary)',
              padding: '0.5rem 1rem',
              borderRadius: '20px',
              cursor: 'pointer',
              fontSize: '0.9rem',
              transition: 'all 0.3s ease',
            }}
            onMouseOver={(e) => { e.currentTarget.style.background = 'var(--primary-glow)'; }}
            onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; }}
          >
            Read Another Wish
          </button>
        </div>

        <button 
          onClick={triggerConfetti}
          style={{
            background: 'var(--primary)',
            color: 'var(--bg-darker)',
            border: 'none',
            padding: '1rem 2rem',
            fontSize: '1.2rem',
            fontWeight: 600,
            borderRadius: '30px',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            boxShadow: '0 4px 15px var(--primary-glow)',
            transition: 'transform 0.2s',
          }}
          onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
          onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <Sparkles size={20} />
          Celebrate!
        </button>
      </div>

      <div style={{ position: 'absolute', bottom: '2rem', textAlign: 'center', width: '100%', opacity: 0.5, fontSize: '0.9rem' }}>
        <p>11 March 2026</p>
      </div>
    </div>
  );
}

export default App;
