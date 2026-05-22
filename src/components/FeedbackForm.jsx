import React, { useState, useEffect, useRef } from 'react';

const MAX_CHARS = 1000;

const FeedbackForm = () => {
  const [isAnon, setIsAnon] = useState(false);
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    judul: '',
    kategori: '',
    pesan: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const formRef = useRef(null);

  const validateField = (id, value) => {
    switch (id) {
      case 'nama':
        if (!value.trim()) return 'ID/Nama Proxy wajib diisi.';
        if (value.trim().length < 3) return 'Nama minimal 3 karakter.';
        return null;
      case 'email':
        if (!value.trim()) return 'Email wajib diisi.';
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRe.test(value.trim())) return 'Format email Proxy tidak valid.';
        return null;
      case 'judul':
        if (!value.trim()) return 'Judul pengaduan wajib diisi.';
        if (value.trim().length < 5) return 'Judul pengaduan minimal 5 karakter.';
        return null;
      case 'pesan':
        if (!value.trim()) return 'Detail pesan wajib diisi.';
        if (value.trim().length < 20) return 'Tuliskan detail minimal 20 karakter.';
        if (value.trim().length > MAX_CHARS) return `Detail terlalu panjang (maks. ${MAX_CHARS} karakter).`;
        return null;
      default:
        return null;
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setIsAnon(checked);
      if (checked) {
        setFormData(prev => ({ ...prev, nama: '', email: '' }));
        setErrors(prev => ({ ...prev, nama: null, email: null }));
      }
    } else {
      let val = value;
      if (name === 'pesan' && val.length > MAX_CHARS) {
        val = val.substring(0, MAX_CHARS);
      }
      setFormData(prev => ({ ...prev, [name]: val }));

      // Live validation if there's an error
      if (errors[name]) {
        const errorMsg = validateField(name, val);
        setErrors(prev => ({ ...prev, [name]: errorMsg }));
      }
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (name === 'nama' && isAnon) return;
    if (name === 'email' && isAnon) return;
    
    if (['nama', 'email', 'judul', 'pesan'].includes(name)) {
      const errorMsg = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: errorMsg }));
    }
  };

  const triggerShake = (elementName) => {
    const el = document.getElementsByName(elementName)[0];
    if (el) {
      el.style.animation = 'none';
      el.offsetHeight; /* trigger reflow */
      el.style.animation = 'retro-shake 0.45s ease';
      el.addEventListener('animationend', () => { el.style.animation = ''; }, { once: true });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let isFormValid = true;
    const newErrors = {};

    ['nama', 'email', 'judul', 'pesan'].forEach(field => {
      if (isAnon && (field === 'nama' || field === 'email')) return;
      
      const errorMsg = validateField(field, formData[field]);
      if (errorMsg) {
        newErrors[field] = errorMsg;
        isFormValid = false;
      }
    });

    if (!isFormValid) {
      setErrors(prev => ({ ...prev, ...newErrors }));
      
      const firstErrorField = Object.keys(newErrors)[0];
      if (firstErrorField) {
        triggerShake(firstErrorField);
        document.getElementsByName(firstErrorField)[0]?.focus();
      }
      return;
    }

    setIsLoading(true);

    // Simulate network request
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsLoading(false);
    setIsSubmitted(true);
    
    setTimeout(() => {
      document.getElementById('form-success')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  const handleReset = () => {
    setFormData({
      nama: '',
      email: '',
      judul: '',
      kategori: '',
      pesan: ''
    });
    setIsAnon(false);
    setErrors({});
    setIsSubmitted(false);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const getInputClass = (name) => {
    let baseClass = name === 'pesan' ? 'retro-textarea' : name === 'kategori' ? 'retro-select' : 'retro-input';
    if (errors[name]) return `${baseClass} is-error`;
    if (formData[name] && !errors[name] && name !== 'kategori') return `${baseClass} is-valid`;
    return baseClass;
  };

  const getCharCountClass = () => {
    const len = formData.pesan.length;
    if (len > MAX_CHARS) return 'char-count is-over';
    if (len > MAX_CHARS * 0.85) return 'char-count is-warn';
    return 'char-count';
  };

  if (isSubmitted) {
    return (
      <div className="form-success" id="form-success" role="status" aria-live="polite">
        <div className="success-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h3 className="success-title">TRANSMISSION COMPLETED</h3>
        <p className="success-text">
          Data berhasil disimpan dalam database HIA. Kritik dan saran Anda sangat berharga bagi masa depan New Eridu.
        </p>
        <div className="save-file-info">
          <p>SAVED FILE: <strong>ZZZ_FEEDBACK_SUCCESS.SAV</strong></p>
          <p>SIZE: <strong>16 KB</strong></p>
        </div>
        <button className="ps2-btn ps2-btn--ghost" id="btn-kirim-lagi" onClick={handleReset}>
          <span className="btn-symbol">◯</span> KIRIM PENGADUAN BARU
        </button>
      </div>
    );
  }

  return (
    <form className="retro-form" id="feedback-form" noValidate aria-label="Formulir pengaduan ZZZ" onSubmit={handleSubmit} ref={formRef}>
      <style>{`
        @keyframes retro-shake {
          0%, 100% { transform: translateX(0); }
          15%      { transform: translateX(-8px); }
          30%      { transform: translateX(8px); }
          45%      { transform: translateX(-6px); }
          60%      { transform: translateX(6px); }
          75%      { transform: translateX(-3px); }
          90%      { transform: translateX(3px); }
        }
      `}</style>
      <div className="form-row">
        <div className="form-group" id="group-nama">
          <label className="retro-label" htmlFor="nama">
            <span className="label-key">[L_STICK]</span> Nama Lengkap
          </label>
          <div className="retro-input-wrap">
            <input
              type="text"
              id="nama"
              name="nama"
              className={getInputClass('nama')}
              placeholder="Masukkan kode unik/nama Proxy"
              autoComplete="name"
              aria-required="true"
              aria-describedby="nama-error"
              value={formData.nama}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isAnon}
              style={{ opacity: isAnon ? 0.35 : 1, pointerEvents: isAnon ? 'none' : 'auto' }}
            />
            <span className="corner-border"></span>
          </div>
          <span className="retro-error" id="nama-error" role="alert">{errors.nama ? `❌ ${errors.nama}` : ''}</span>
        </div>

        <div className="form-group" id="group-email">
          <label className="retro-label" htmlFor="email">
            <span className="label-key">[R_STICK]</span> Alamat Email
          </label>
          <div className="retro-input-wrap">
            <input
              type="email"
              id="email"
              name="email"
              className={getInputClass('email')}
              placeholder="proxy@neweridu.net"
              autoComplete="email"
              aria-required="true"
              aria-describedby="email-error"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isAnon}
              style={{ opacity: isAnon ? 0.35 : 1, pointerEvents: isAnon ? 'none' : 'auto' }}
            />
            <span className="corner-border"></span>
          </div>
          <span className="retro-error" id="email-error" role="alert">{errors.email ? `❌ ${errors.email}` : ''}</span>
        </div>
      </div>

      <div className="form-group" id="group-judul">
        <label className="retro-label" htmlFor="judul">
          <span className="label-key">[SELECT]</span> Judul Pengaduan
        </label>
        <div className="retro-input-wrap">
          <input
            type="text"
            id="judul"
            name="judul"
            className={getInputClass('judul')}
            placeholder="Contoh: Bug Hollow Zero, Saran Event Cassette, Kritik UI..."
            aria-required="true"
            aria-describedby="judul-error"
            value={formData.judul}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <span className="corner-border"></span>
        </div>
        <span className="retro-error" id="judul-error" role="alert">{errors.judul ? `❌ ${errors.judul}` : ''}</span>
      </div>

      <div className="form-group" id="group-kategori">
        <label className="retro-label" htmlFor="kategori">
          <span className="label-key">[L1 / R1]</span> Kategori Pengaduan
        </label>
        <div className="retro-select-wrap">
          <select 
            id="kategori" 
            name="kategori" 
            className={getInputClass('kategori')} 
            aria-required="true"
            value={formData.kategori}
            onChange={handleChange}
          >
            <option value="" disabled>Pilih Kategori Sistem...</option>
            <option value="saran">💡 Saran Perbaikan</option>
            <option value="bug">🐛 Laporan Bug / Eror</option>
            <option value="balance">⚖️ Karakter / Combat Balance</option>
            <option value="gacha">🎰 Gacha / Signal Search</option>
            <option value="hollow">🌀 Hollow Zero & Rally Suggestion</option>
            <option value="lainnya">📌 Masalah Lainnya</option>
          </select>
          <span className="retro-select-arrow">▼</span>
          <span className="corner-border"></span>
        </div>
      </div>

      <div className="form-group" id="group-pesan">
        <label className="retro-label" htmlFor="pesan">
          <span className="label-key">[KEYPAD]</span> Detail Pengaduan / Pesan
        </label>
        <div className="retro-input-wrap">
          <textarea
            id="pesan"
            name="pesan"
            className={getInputClass('pesan')}
            rows="5"
            placeholder="Tulis kritik, saran, atau kronologi bug Anda secara rinci di sini..."
            aria-required="true"
            aria-describedby="pesan-error pesan-count"
            value={formData.pesan}
            onChange={handleChange}
            onBlur={handleBlur}
          ></textarea>
          <span className="corner-border"></span>
        </div>
        <div className="textarea-footer">
          <span className="retro-error" id="pesan-error" role="alert">{errors.pesan ? `❌ ${errors.pesan}` : ''}</span>
          <span className={getCharCountClass()} id="pesan-count" aria-live="polite">{formData.pesan.length} / {MAX_CHARS}</span>
        </div>
      </div>

      <div className="form-check-group" id="group-anonim">
        <label className="retro-check" htmlFor="anonim">
          <input 
            type="checkbox" 
            id="anonim" 
            name="anonim" 
            className="retro-check-input" 
            checked={isAnon}
            onChange={handleChange}
          />
          <span className="retro-check-box" aria-hidden="true"></span>
          <span className="retro-check-label">Kirim sebagai <strong>ANONYMOUS PROXY</strong> (Sembunyikan data pribadi)</span>
        </label>
      </div>

      <button type="submit" className={`ps2-btn ${isLoading ? 'is-loading' : ''}`} id="btn-submit" disabled={isLoading}>
        <span className="ps2-btn__text">
          <span className="btn-symbol">✕</span> TRANSMIT DATA
        </span>
        <span className="ps2-btn__loading" aria-hidden="true">
          <span className="retro-spinner"></span> TRANSMITTING...
        </span>
      </button>
    </form>
  );
};

export default FeedbackForm;
