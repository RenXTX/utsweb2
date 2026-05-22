import React from 'react';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="ps2-footer" role="contentinfo">
      <div className="container footer__inner">
        <div className="ps2-buttons">
          <span className="footer-btn"><span className="btn-shape cross">✕</span> SELECT</span>
          <span className="footer-btn"><span className="btn-shape circle">◯</span> BACK</span>
          <span className="footer-btn"><span className="btn-shape triangle">△</span> OPTIONS</span>
          <span className="footer-btn"><span className="btn-shape square">⬜</span> INFO</span>
        </div>
        <div className="footer-copy">
          &copy; <span id="footer-year">{year}</span> ZENLESS ZONE ZERO. COGNOSPHERE. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
