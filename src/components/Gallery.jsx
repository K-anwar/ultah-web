// ============================================
// KONFIGURASI GALLERY
// Ganti dengan ID file Google Drive kamu sendiri
// Format: { id: 'FILE_ID', caption: 'Deskripsi' }
// ============================================
const GALLERY_IMAGES = [
  { id: '1abc123def456', caption: '🎀 Momen Indah 1' },
  { id: '2bcd234efg567', caption: '🌸 Momen Indah 2' },
  { id: '3cde345fgh678', caption: '💙 Momen Indah 3' },
  { id: '4def456ghi789', caption: '🩷 Momen Indah 4' },
  { id: '5efg567hij890', caption: '✨ Momen Indah 5' },
  { id: '6fgh678ijk901', caption: '🎂 Momen Indah 6' },
];

// Link folder Google Drive untuk tombol "More Photos"
const GALLERY_FOLDER_URL = 'https://drive.google.com/drive/folders/1CfHw6d79_CM-pBl3LcRYczfOY5xnwyOQ';

function Gallery() {
  // Jika belum ada gambar dikonfigurasi, tampilkan placeholder
  if (!GALLERY_IMAGES || GALLERY_IMAGES.length === 0) {
    return (
      <section id="gallery">
        <h2 className="section-title">📸 Galeri Kenangan</h2>
        <p className="section-subtitle">Momen-momen indah yang tersimpan di Google Drive</p>
        <div className="gallery">
          <div className="gallery-item" style={{ gridColumn: '1 / -1', padding: '40px', textAlign: 'center' }}>
            <span style={{ fontSize: '2.5rem' }}>📁</span>
            <p style={{ marginTop: '10px', color: '#8a7a82' }}>Foto dari Google Drive akan muncul di sini</p>
            <p style={{ fontSize: '0.75rem', color: '#b0a0a8' }}>(Konfigurasi GALLERY_IMAGES di Gallery.jsx)</p>
          </div>
        </div>
        
        {/* Tombol More tetap muncul meskipun gallery kosong */}
        <div style={{ textAlign: 'center', marginTop: '25px' }}>
          <a
            href={GALLERY_FOLDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="confetti-btn"
            style={{ textDecoration: 'none', display: 'inline-block' }}
          >
            📁 More Photos →
          </a>
        </div>
      </section>
    );
  }

  return (
    <section id="gallery">
      <h2 className="section-title">📸 Galeri Kenangan</h2>
      <p className="section-subtitle">Momen-momen indah yang tersimpan di Google Drive</p>
      
      <div className="gallery">
        {GALLERY_IMAGES.map((img, index) => {
          const imgUrl = `https://drive.google.com/uc?export=view&id=${img.id}`;
          
          return (
            <div 
              className="gallery-item" 
              key={index}
              title={img.caption || `Foto ${index + 1}`}
              onClick={() => window.open(imgUrl, '_blank')}
            >
              <img
                src={imgUrl}
                alt={img.caption || `Foto ${index + 1}`}
                loading="lazy"
                onError={(e) => {
                  // Fallback jika gambar gagal dimuat
                  e.target.style.display = 'none';
                  e.target.parentNode.innerHTML = `
                    <div style="text-align:center; padding:20px;">
                      <span style="font-size:2rem;">🖼️</span>
                      <p style="font-size:0.8rem; color:#8a7a82;">${img.caption || 'Foto ' + (index + 1)}</p>
                      <p style="font-size:0.65rem; color:#b0a0a8;">Periksa link Drive</p>
                    </div>
                  `;
                }}
              />
            </div>
          );
        })}
      </div>
      
      {/* ========== TOMBOL MORE PHOTOS ========== */}
      <div style={{ textAlign: 'center', marginTop: '25px' }}>
        <a
          href={GALLERY_FOLDER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="confetti-btn"
          style={{ textDecoration: 'none', display: 'inline-block' }}
        >
          📁 More Photos →
        </a>
      </div>
    </section>
  );
}

export default Gallery;