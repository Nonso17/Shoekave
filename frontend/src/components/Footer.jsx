import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ShoeLogo from './ShoeLogo';

function Footer() {
  const navigate = useNavigate();
  const [activeModal, setActiveModal] = useState(null);

  const scrollToCollection = (e) => {
    e.preventDefault();
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById('collection');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById('collection');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <footer className="footer footer-christmas">
        {/* Twinkling Christmas Lights Strip */}
        <div className="christmas-lights" aria-hidden="true">
          {Array.from({ length: 18 }).map((_, i) => (
            <span key={i} className={`light-bulb bulb-${i % 4}`} />
          ))}
        </div>

        {/* Falling Snow Overlay on Footer */}
        <div className="footer-snow" aria-hidden="true">
          {Array.from({ length: 16 }).map((_, i) => (
            <span key={i} className="snowflake footer-snowflake">
              {i % 2 === 0 ? "\u2744" : "\u2745"}
            </span>
          ))}
        </div>

        <div className="container footer-inner-content">
          <div className="footer-content">
            <div className="footer-brand">
              <h3 style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "0.6rem" }} onClick={() => { navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                <span className="logo-santa-wrap">
                  <svg
                    className="santa-hat-svg"
                    width="18"
                    height="14"
                    viewBox="0 0 28 22"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 17C5 9 11 3 19 3C22 3 24.5 5 25 8C23 7.5 21 8.5 20.5 10.5C19 11 16.5 14 16 17H4Z"
                      fill="#dc2626"
                    />
                    <circle cx="25.5" cy="9" r="2.6" fill="#ffffff" />
                    <rect x="2.5" y="16" width="15" height="4.2" rx="2.1" fill="#ffffff" />
                  </svg>
                  <ShoeLogo size={28} />
                </span>
                <span>Shoe<span>Kave</span></span>
              </h3>
              <p>Elevate your everyday style with our premium collection of footwear. Designed for comfort, built for greatness.</p>
              <div className="footer-holiday-badge">
                <span aria-hidden="true">🎄</span>
                <span>Merry Christmas &amp; Happy New Year!</span>
                <span aria-hidden="true">🎁</span>
              </div>
            </div>

            <div className="footer-links">
              <h4>Shop</h4>
              <ul>
                <li><a href="#collection" onClick={scrollToCollection}>Sneakers</a></li>
                <li><a href="#collection" onClick={scrollToCollection}>Boots</a></li>
                <li><a href="#collection" onClick={scrollToCollection}>New Arrivals</a></li>
                <li><a href="#collection" onClick={scrollToCollection}>Sale</a></li>
              </ul>
            </div>

            <div className="footer-links">
              <h4>Support</h4>
              <ul>
                <li>
                  <a href="#contact" onClick={(e) => { e.preventDefault(); setActiveModal('contact'); }}>
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span aria-hidden="true">&#10052; </span>
            &copy; 2026 ShoeKave. All rights reserved. Wishing you a joyful holiday season!
            <span aria-hidden="true"> &#10052;</span>
          </div>
        </div>
      </footer>

      {/* Contact Us Modal */}
      {activeModal === 'contact' && (
        <div className="footer-modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="footer-modal-card animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="footer-modal-header">
              <h3>Contact Us</h3>
              <button className="footer-modal-close" onClick={() => setActiveModal(null)}>&times;</button>
            </div>

            <div className="footer-modal-body" style={{ textAlign: "center", padding: "1.5rem 0" }}>
              <p style={{ fontSize: "1rem", color: "var(--text-secondary)", marginBottom: "0.8rem" }}>
                Customer Care & Support Line:
              </p>
              <a
                href="tel:08167686737"
                style={{
                  fontSize: "1.6rem",
                  fontWeight: "800",
                  color: "var(--accent-color)",
                  letterSpacing: "0.05em",
                  textDecoration: "none",
                }}
              >
                08167686737
              </a>
            </div>

            <div className="footer-modal-footer">
              <button className="btn btn-accent" onClick={() => setActiveModal(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Footer;
