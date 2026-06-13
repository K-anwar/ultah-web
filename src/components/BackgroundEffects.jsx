import { useEffect } from 'react';

const balloonColors = [
  '#FF69B4', '#FFB6C1', '#FF1493', '#FFC0CB', '#FF91A4',
  '#87CEEB', '#6495ED', '#4169E1', '#00BFFF', '#B8D4F0',
  '#FFD1DC', '#DDA0DD', '#F8A5C2', '#7EC8E3', '#FF85A2'
];

const sparkleEmojis = ['✨', '💖', '💙', '⭐', '💫', '🌟', '💝', '🩷'];

function BackgroundEffects() {
  useEffect(() => {
    // --- BALOON LOGIC ---
    const balloonContainer = document.getElementById('balloon-container');
    
    function createBalloon() {
      if (!balloonContainer) return;
      const balloon = document.createElement('div');
      balloon.classList.add('balloon');
      const color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
      const size = Math.random() * 35 + 40;
      
      balloon.style.width = size + 'px';
      balloon.style.height = (size * 1.3) + 'px';
      balloon.style.left = Math.random() * 90 + '%';
      balloon.style.backgroundColor = color;
      balloon.style.boxShadow = `inset -8px -8px 20px rgba(0,0,0,0.15), inset 4px 4px 12px rgba(255,255,255,0.4)`;
      balloon.style.animationDuration = (Math.random() * 10 + 14) + 's';
      balloon.style.animationDelay = Math.random() * 8 + 's';
      
      balloonContainer.appendChild(balloon);
      
      // Hapus balon setelah animasi selesai (durasi + delay)
      const duration = parseFloat(balloon.style.animationDuration) + parseFloat(balloon.style.animationDelay);
      setTimeout(() => {
        if (balloon.parentNode) balloon.remove();
      }, duration * 1000 + 2000);
    }
    
    // Awal spawn
    for (let i = 0; i < 10; i++) {
      setTimeout(() => createBalloon(), i * 400);
    }
    
    // Spawn balon setiap 5 detik
    const balloonInterval = setInterval(() => {
      for (let i = 0; i < 3; i++) {
        setTimeout(() => createBalloon(), i * 400);
      }
    }, 5000);
    
    // --- SPARKLE LOGIC ---
    const sparkleContainer = document.getElementById('sparkle-container');
    
    function createSparkle() {
      if (!sparkleContainer) return;
      const sparkle = document.createElement('div');
      sparkle.classList.add('sparkle');
      sparkle.textContent = sparkleEmojis[Math.floor(Math.random() * sparkleEmojis.length)];
      sparkle.style.left = Math.random() * 92 + '%';
      sparkle.style.top = Math.random() * 85 + '%';
      sparkle.style.fontSize = (Math.random() * 18 + 12) + 'px';
      sparkle.style.animationDuration = (Math.random() * 5 + 5) + 's';
      sparkle.style.animationDelay = Math.random() * 4 + 's';
      
      sparkleContainer.appendChild(sparkle);
      
      const duration = parseFloat(sparkle.style.animationDuration) + parseFloat(sparkle.style.animationDelay);
      setTimeout(() => {
        if (sparkle.parentNode) sparkle.remove();
      }, duration * 1000 + 1000);
    }
    
    for (let i = 0; i < 18; i++) {
      setTimeout(() => createSparkle(), i * 500);
    }
    
    const sparkleInterval = setInterval(() => {
      if (sparkleContainer && sparkleContainer.children.length < 15) {
        createSparkle();
      }
    }, 3000);
    
    // --- Cleanup ---
    return () => {
      clearInterval(balloonInterval);
      clearInterval(sparkleInterval);
      // Hapus semua balon dan sparkle yang tersisa
      if (balloonContainer) balloonContainer.innerHTML = '';
      if (sparkleContainer) sparkleContainer.innerHTML = '';
    };
  }, []);
  
  return (
    <>
      <div id="balloon-container" className="balloon-container" />
      <div id="sparkle-container" />
    </>
  );
}

export default BackgroundEffects;