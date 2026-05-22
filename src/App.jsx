import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import FeedbackForm from './components/FeedbackForm';

function App() {
  return (
    <>
      <div className="crt-overlay" aria-hidden="true"></div>
      <div className="crt-vignette" aria-hidden="true"></div>

      <div className="ps2-bg" aria-hidden="true">
        <div className="ps2-grid"></div>
        <div className="ps2-tower ps2-tower--1"></div>
        <div className="ps2-tower ps2-tower--2"></div>
        <div className="ps2-tower ps2-tower--3"></div>
        <div className="ps2-tower ps2-tower--4"></div>
        <div className="ps2-cubes">
          <span></span><span></span><span></span><span></span><span></span>
        </div>
      </div>

      <Header />

      <main className="main-terminal">
        <div className="container container--narrow">
          
          <div className="terminal__meta">
            <div className="logo-box">
              <img src="/banner.png" alt="Zenless Zone Zero Retro Badge" className="zzz-logo" />
            </div>
            <div className="meta-details">
              <span className="tag-yellow">NEW ERIDU NET</span>
              <h2 className="meta-title">ZENLESS ZONE ZERO</h2>
              <p className="meta-desc">
                Selamat datang di Terminal Pengaduan, Kritik, dan Saran Proxy. 
                Setiap data yang Anda kirimkan akan diproses langsung oleh Departemen Manajemen Operasional HIA.
              </p>
            </div>
          </div>

          <section className="memory-card" aria-labelledby="form-heading">
            <div className="mc__header">
              <div className="mc__slot">SLOT 1</div>
              <div className="mc__title-bar">
                <span className="mc__icon">💾</span>
                <span className="mc__title" id="form-heading">ZZZ_SYSTEM_FEEDBACK.DAT</span>
              </div>
              <div className="mc__size">8MB</div>
            </div>

            <div className="mc__body">
              <FeedbackForm />
            </div>
          </section>

          <section className="support-terminal" aria-label="Informasi Dukungan Pelanggan">
            <div className="terminal-panel-header">SUPPORT CORE TERMINAL INFO</div>
            <div className="support-grid">
              <div className="support-card" id="info-email">
                <span className="support-icon">✉</span>
                <div>
                  <p className="support-label">EMAIL DUKUNGAN</p>
                  <p className="support-value">cssupport@zenlesszonzero.com</p>
                </div>
              </div>
              <div className="support-card" id="info-ig">
                <span className="support-icon">📸</span>
                <div>
                  <p className="support-label">OFFICIAL INSTAGRAM</p>
                  <p className="support-value">@zenlesszonezero</p>
                </div>
              </div>
              <div className="support-card" id="info-jam">
                <span className="support-icon">⏱</span>
                <div>
                  <p className="support-label">DEPARTEMEN LAYANAN</p>
                  <p className="support-value">Aktif 24/7 di New Eridu</p>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </>
  );
}

export default App;
