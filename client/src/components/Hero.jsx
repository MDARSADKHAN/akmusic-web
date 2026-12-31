import { STUDIO_INFO, makeWhatsAppUrl } from '../data/studioInfo';
import { IconPhone, IconPin, IconWhatsApp } from './Icons';

export default function Hero({ onOpenBooking }) {
  const waPrimary = makeWhatsAppUrl(
    STUDIO_INFO.phones[0].raw,
    'Hello akmusic.com! I want to book a studio session in Prayagraj.'
  );

  return (
    <section id="top" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <img
          src="/images/hero-studio.jpg"
          alt="akmusic.com recording studio control room in Prayagraj"
        />
        <div className="hero-scrim" />
      </div>

      <div className="container hero-grid">
        <div>
          <div className="hero-badge-row">
            <span className="pill pill-gold">
              <span className="live-dot" />
              Prayagraj Recording &amp; Film Studio
            </span>
            <span className="pill">Open Daily • 9 AM – 9 PM</span>
          </div>

          <h1 className="hero-title">
            Sound, Cinema &amp; <span className="accent">Music Mastery</span> under one roof.
          </h1>

          <p className="hero-desc">
            <strong>akmusic.com</strong> brings broadcast-grade music recording,
            dubbing, album background music, advertisement jingles, video editing,
            shortfilm &amp; film shooting, and mentored music classes at Chota Bhagara, Porvanchal Chauraha, Prayagraj.
          </p>

          <div className="hero-cta-row">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onOpenBooking(null)}
            >
              Book a Studio Session
            </button>
            <a href="#services" className="btn btn-secondary">
              View Services &amp; Prices
            </a>
            <a
              href={waPrimary}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp"
            >
              <IconWhatsApp size={17} />
              WhatsApp Now
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <div className="stat-value">8+</div>
              <div className="stat-label">Audio &amp; Film Services</div>
            </div>
            <div>
              <div className="stat-value">₹1,200</div>
              <div className="stat-label">Starting Dubbing / Hr</div>
            </div>
            <div>
              <div className="stat-value">5+</div>
              <div className="stat-label">Music Class Tracks</div>
            </div>
          </div>
        </div>

        <aside className="hero-card" aria-label="Direct studio contact card">
          <div className="hero-card-top">
            <span className="pill pill-gold">Direct Booking Desk</span>
            <div className="waveform-bars" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>

          <h3>Call or WhatsApp the Studio</h3>
          <p className="hero-card-sub">
            Instant slot confirmation for recording, dubbing, shoots, or class trial visits.
          </p>

          <div className="quick-phone-list">
            {STUDIO_INFO.phones.map((phone) => (
              <div key={phone.raw} className="quick-phone-item">
                <div>
                  <div className="quick-phone-number">{phone.raw}</div>
                  <div className="quick-phone-role">{phone.label}</div>
                </div>
                <div className="quick-phone-btns">
                  <a
                    href={`tel:+91${phone.raw}`}
                    className="icon-btn"
                    aria-label={`Call ${phone.raw}`}
                    title={`Call ${phone.raw}`}
                  >
                    <IconPhone size={15} />
                  </a>
                  <a
                    href={makeWhatsAppUrl(
                      phone.raw,
                      'Hello akmusic.com! I have an enquiry about your studio services.'
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="icon-btn wa"
                    aria-label={`WhatsApp ${phone.raw}`}
                    title={`WhatsApp ${phone.raw}`}
                  >
                    <IconWhatsApp size={15} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="hero-address-bar">
            <IconPin size={17} />
            <div>
              <strong>Studio Address:</strong> {STUDIO_INFO.address}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
