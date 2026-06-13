import { useState, useEffect } from 'react';

// ============================================
// KONFIGURASI GOOGLE APPS SCRIPT
// Ganti dengan URL Web App Google Apps Script kamu
// Jika kosong, ucapan hanya disimpan di localStorage
// ============================================
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxvWaKhd0LBXK3h_XJ7MUWv01EoYeR49lfUPuzli6SOQHukTSq-_wEaQYo5KTKlkcrRfA/exec';

function WishesSection() {
  const [wishes, setWishes] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Ambil data ucapan saat komponen pertama kali dimuat
  useEffect(() => {
    fetchWishes();
  }, []);

  // Fungsi untuk mengambil ucapan dari Google Sheets (atau localStorage)
  const fetchWishes = async () => {
    if (GOOGLE_SCRIPT_URL) {
      try {
        const response = await fetch(GOOGLE_SCRIPT_URL + '?action=getWishes');
        const data = await response.json();
        if (data.success && data.wishes) {
          // Tampilkan dengan urutan terbaru di atas
          setWishes(data.wishes.reverse());
          return;
        }
      } catch (error) {
        console.log('Gagal mengambil dari Google Sheets, fallback ke localStorage');
      }
    }
    // Fallback: localStorage
    const local = JSON.parse(localStorage.getItem('birthdayWishes') || '[]');
    setWishes(local.reverse());
  };

  // Simpan ucapan ke localStorage sebagai cadangan
  const saveLocal = (wish) => {
    const local = JSON.parse(localStorage.getItem('birthdayWishes') || '[]');
    local.push(wish);
    localStorage.setItem('birthdayWishes', JSON.stringify(local));
  };

  // Handler submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedMessage) return;

    setIsSubmitting(true);
    setStatus('⏳ Mengirim ucapan...');

    const newWish = {
      name: trimmedName,
      message: trimmedMessage,
      timestamp: new Date().toLocaleString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    // Jika Google Script tersedia, kirim ke sana
    if (GOOGLE_SCRIPT_URL) {
      try {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors', // penting untuk menghindari masalah CORS
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...newWish, action: 'addWish' }),
        });
        // Karena mode no-cors, kita tidak bisa membaca response,
        // jadi kita anggap berhasil
      } catch (err) {
        console.error('Gagal mengirim ke Google Sheets:', err);
      }
    }

    // Selalu simpan di localStorage sebagai cadangan
    saveLocal(newWish);

    // Reset form dan perbarui daftar
    setName('');
    setMessage('');
    setStatus('✅ Ucapan terkirim! Terima kasih 💖');
    setIsSubmitting(false);
    fetchWishes();

    // Hapus status setelah beberapa detik
    setTimeout(() => {
      setStatus('');
    }, 4000);
  };

  return (
    <section className="wishes-section" id="wishes">
      <h2 className="section-title">💝 Kirim Ucapan</h2>
      <p className="section-subtitle">Tulis ucapan dan doa terbaikmu ✨</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="wishName">Nama Kamu</label>
          <input
            id="wishName"
            type="text"
            placeholder="Tulis namamu..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={50}
            disabled={isSubmitting}
          />
        </div>

        <div className="form-group">
          <label htmlFor="wishMessage">Ucapan & Doa</label>
          <textarea
            id="wishMessage"
            placeholder="Tulis ucapan ulang tahun yang indah..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            maxLength={500}
            disabled={isSubmitting}
          />
        </div>

        <button
          type="submit"
          className="submit-btn"
          disabled={isSubmitting}
        >
          {isSubmitting ? '⏳ Mengirim...' : '💌 Kirim Ucapan'}
        </button>

        {status && (
          <div
            className={`form-status ${
              status.includes('✅') ? 'success' : status.includes('❌') ? 'error' : ''
            }`}
          >
            {status}
          </div>
        )}
      </form>

      {/* Daftar ucapan */}
      <div className="wishes-list">
        {wishes.length === 0 ? (
          <p className="no-wishes">🕊️ Belum ada ucapan. Jadilah yang pertama! 💖</p>
        ) : (
          wishes.map((wish, index) => (
            <div className="wish-item" key={index}>
              <div className="wish-name">💐 {escapeHTML(wish.name)}</div>
              <div className="wish-message">{escapeHTML(wish.message)}</div>
              <div className="wish-time">🕐 {escapeHTML(wish.timestamp)}</div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

// Fungsi bantu untuk mencegah XSS
function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

export default WishesSection;