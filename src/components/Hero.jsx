import { useState } from 'react';

function Hero() {
  const [cakeScale, setCakeScale] = useState(1);

  const handleCakeClick = () => {
    // Efek membesar sesaat
    setCakeScale(1.3);
    setTimeout(() => setCakeScale(1), 200);
    
    // Panggil fungsi confetti global (disediakan oleh ConfettiCanvas)
    if (window.spawnConfetti) {
      window.spawnConfetti(150);
    }
  };

  const handleConfettiButton = () => {
    if (window.spawnConfetti) {
      window.spawnConfetti(250);
    }
  };

  return (
    <section className="hero-section" id="hero">
      <div className="hero-badge">✨ Hari Spesial ✨</div>
      
      <h1 className="hero-title">Selamat Ulang Tahun!</h1>
      
      <p className="hero-subtitle">
        Semoga hari ini penuh kebahagiaan dan cinta 🎀
      </p>
      
      <p className="hero-date">🎂 06 November 2026 🎂</p>
      
      <div
        className="hero-cake"
        onClick={handleCakeClick}
        style={{ 
          transform: `scale(${cakeScale})`,
          transition: 'transform 0.2s ease',
          cursor: 'pointer',
          display: 'inline-block'
        }}
        title="Klik aku! 🎉"
      >
        🎂
      </div>
      
      <br />
      
      <button 
        className="confetti-btn" 
        onClick={handleConfettiButton}
      >
        🎉 Taburkan Confetti! 🎊
      </button>
    </section>
  );
}

export default Hero;