import { useEffect, useRef } from 'react';

const colors = [
  '#FF69B4', '#FFB6C1', '#FF1493', '#FFC0CB', '#FF91A4',
  '#87CEEB', '#6495ED', '#4169E1', '#00BFFF', '#B8D4F0',
  '#FFD700', '#FFA500', '#FF6347', '#FFD1DC', '#DDA0DD'
];

function ConfettiCanvas() {
  const canvasRef = useRef(null);
  // Variabel ini tidak boleh di-reset saat re‑render, jadi kita gunakan useRef
  const particlesRef = useRef([]);
  const animIdRef = useRef(null);

  const resize = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
  };

  const createParticle = () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight - window.innerHeight,
    w: Math.random() * 10 + 5,
    h: Math.random() * 6 + 3,
    color: colors[Math.floor(Math.random() * colors.length)],
    vx: (Math.random() - 0.5) * 3,
    vy: Math.random() * 3 + 2,
    rotation: Math.random() * 360,
    rotationSpeed: (Math.random() - 0.5) * 8,
    opacity: Math.random() * 0.7 + 0.3,
    shape: Math.random() > 0.5 ? 'rect' : 'circle',
  });

  const spawn = (count = 150) => {
    for (let i = 0; i < count; i++) {
      particlesRef.current.push(createParticle());
    }
  };

  const animate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particlesRef.current = particlesRef.current.filter(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotationSpeed;
      p.vy += 0.015;
      p.opacity -= 0.002;

      if (p.y > canvas.height + 50 || p.opacity <= 0) return false;

      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;

      if (p.shape === 'rect') {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      return true;
    });

    animIdRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    resize();
    window.addEventListener('resize', resize);

    // Mulai confetti awal
    spawn(120);
    animIdRef.current = requestAnimationFrame(animate);

    // Ekspos fungsi spawn agar bisa dipanggil dari komponen lain
    window.spawnConfetti = spawn;

    return () => {
      cancelAnimationFrame(animIdRef.current);
      window.removeEventListener('resize', resize);
      delete window.spawnConfetti;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="confetti-canvas"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9999
      }}
    />
  );
}

export default ConfettiCanvas;