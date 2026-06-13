import { useState, useRef } from 'react';

// ============================================
// KONFIGURASI MUSIK
// Ganti dengan link file musik dari Google Drive
// Format: https://drive.google.com/uc?export=download&id=FILE_ID
// Jika kosong, tombol akan muncul tapi tidak memutar apa pun
// ============================================
const MUSIC_DRIVE_URL = '';

function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggle = () => {
    if (!MUSIC_DRIVE_URL) {
      alert('🎵 Musik belum dikonfigurasi.\nTambahkan link file musik dari Google Drive di MusicToggle.jsx');
      return;
    }

    if (!audioRef.current) {
      // Buat objek Audio hanya saat pertama kali dipakai
      audioRef.current = new Audio(MUSIC_DRIVE_URL);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.5; // volume 50%
    }

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setPlaying(true))
        .catch(() => {
          alert('⚠️ Gagal memutar musik. Pastikan file bisa diakses publik.');
        });
    }
  };

  return (
    <button
      className={`music-toggle ${playing ? 'playing' : ''}`}
      onClick={toggle}
      title={playing ? 'Hentikan musik' : 'Putar musik'}
    >
      {playing ? '🎶' : '🎵'}
    </button>
  );
}

export default MusicToggle;