'use strict';

document.addEventListener('DOMContentLoaded', () => {

  const clockDisplay = document.getElementById('clock-display');
  
  function updateClock() {
    const now = new Date();
    const hrs = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    const secs = String(now.getSeconds()).padStart(2, '0');
    if (clockDisplay) {
      clockDisplay.textContent = `${hrs}:${mins}:${secs}`;
    }
  }
  
  setInterval(updateClock, 1000);
  updateClock();

  const pesanTextarea = document.getElementById('pesan');
  const charCount     = document.getElementById('pesan-count');
  const MAX_CHARS     = 1000;

  if (pesanTextarea && charCount) {
    pesanTextarea.addEventListener('input', () => {
      const len = pesanTextarea.value.length;
      charCount.textContent = `${len} / ${MAX_CHARS}`;
      charCount.classList.toggle('is-warn', len > MAX_CHARS * 0.85 && len <= MAX_CHARS);
      charCount.classList.toggle('is-over', len > MAX_CHARS);
      
      if (len > MAX_CHARS) {
        pesanTextarea.value = pesanTextarea.value.substring(0, MAX_CHARS);
        charCount.textContent = `${MAX_CHARS} / ${MAX_CHARS}`;
      }
    });
  }

  const anonimsCheck = document.getElementById('anonim');
  const namaInput    = document.getElementById('nama');
  const emailInput   = document.getElementById('email');

  if (anonimsCheck && namaInput && emailInput) {
    anonimsCheck.addEventListener('change', () => {
      const isAnon = anonimsCheck.checked;
      [namaInput, emailInput].forEach(input => {
        input.disabled = isAnon;
        input.style.opacity = isAnon ? '0.35' : '1';
        input.style.pointerEvents = isAnon ? 'none' : 'auto';
        if (isAnon) {
          input.value = '';
          input.classList.remove('is-error', 'is-valid');
        }
      });
      if (isAnon) {
        document.getElementById('nama-error').textContent = '';
        document.getElementById('email-error').textContent = '';
      }
    });
  }

  const form       = document.getElementById('feedback-form');
  const btnSubmit  = document.getElementById('btn-submit');
  const successBox = document.getElementById('form-success');
  const btnLagi    = document.getElementById('btn-kirim-lagi');

  const validationFields = [
    {
      id: 'nama',
      errorId: 'nama-error',
      validate(val) {
        if (!val.trim())           return 'ID/Nama Proxy wajib diisi.';
        if (val.trim().length < 3) return 'Nama minimal 3 karakter.';
        return null;
      }
    },
    {
      id: 'email',
      errorId: 'email-error',
      validate(val) {
        if (!val.trim()) return 'Email wajib diisi.';
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRe.test(val.trim())) return 'Format email Proxy tidak valid.';
        return null;
      }
    },
    {
      id: 'judul',
      errorId: 'judul-error',
      validate(val) {
        if (!val.trim())           return 'Judul pengaduan wajib diisi.';
        if (val.trim().length < 5) return 'Judul pengaduan minimal 5 karakter.';
        return null;
      }
    },
    {
      id: 'pesan',
      errorId: 'pesan-error',
      validate(val) {
        if (!val.trim())             return 'Detail pesan wajib diisi.';
        if (val.trim().length < 20)  return 'Tuliskan detail minimal 20 karakter.';
        if (val.trim().length > MAX_CHARS) return `Detail terlalu panjang (maks. ${MAX_CHARS} karakter).`;
        return null;
      }
    }
  ];

  validationFields.forEach(({ id, errorId, validate }) => {
    const input = document.getElementById(id);
    const errorEl = document.getElementById(errorId);
    if (!input || !errorEl) return;

    input.addEventListener('blur', () => checkField(input, errorEl, validate));
    input.addEventListener('input', () => {
      if (input.classList.contains('is-error')) {
        checkField(input, errorEl, validate);
      }
    });
  });

  function checkField(input, errorEl, validate) {
    const errorMsg = validate(input.value);
    if (errorMsg) {
      input.classList.add('is-error');
      input.classList.remove('is-valid');
      errorEl.textContent = '❌ ' + errorMsg;
      return false;
    } else {
      input.classList.remove('is-error');
      input.classList.add('is-valid');
      errorEl.textContent = '';
      return true;
    }
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const isAnon = anonimsCheck ? anonimsCheck.checked : false;
      let isFormValid = true;

      validationFields.forEach(({ id, errorId, validate }) => {
        if (isAnon && (id === 'nama' || id === 'email')) return;
        
        const input   = document.getElementById(id);
        const errorEl = document.getElementById(errorId);
        if (input && errorEl) {
          if (!checkField(input, errorEl, validate)) {
            isFormValid = false;
          }
        }
      });

      if (!isFormValid) {
        const firstErrField = form.querySelector('.is-error');
        if (firstErrField) {
          firstErrField.focus();
          shakeElement(firstErrField);
        }
        return;
      }

      if (btnSubmit) {
        btnSubmit.classList.add('is-loading');
        btnSubmit.disabled = true;
      }

      await new Promise(resolve => setTimeout(resolve, 2000));

      if (btnSubmit) {
        btnSubmit.classList.remove('is-loading');
        btnSubmit.disabled = false;
      }
      form.hidden = true;
      if (successBox) {
        successBox.hidden = false;
        successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  if (btnLagi) {
    btnLagi.addEventListener('click', () => {
      if (form) form.reset();
      if (form) form.hidden = false;
      if (successBox) successBox.hidden = true;
      if (charCount) charCount.textContent = `0 / ${MAX_CHARS}`;
      if (charCount) charCount.classList.remove('is-warn', 'is-over');

      document.querySelectorAll('.retro-input, .retro-textarea').forEach(el => {
        el.classList.remove('is-valid', 'is-error');
        el.disabled = false;
        el.style.opacity = '1';
        el.style.pointerEvents = 'auto';
      });
      document.querySelectorAll('.retro-error').forEach(el => el.textContent = '');
      
      if (form) form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function shakeElement(el) {
    el.style.animation = 'none';
    el.offsetHeight;
    el.style.animation = 'retro-shake 0.45s ease';
    el.addEventListener('animationend', () => { el.style.animation = ''; }, { once: true });
  }

  const shakeAnim = document.createElement('style');
  shakeAnim.textContent = `
    @keyframes retro-shake {
      0%, 100% { transform: translateX(0); }
      15%      { transform: translateX(-8px); }
      30%      { transform: translateX(8px); }
      45%      { transform: translateX(-6px); }
      60%      { transform: translateX(6px); }
      75%      { transform: translateX(-3px); }
      90%      { transform: translateX(3px); }
    }
  `;
  document.head.appendChild(shakeAnim);

  const footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

});
