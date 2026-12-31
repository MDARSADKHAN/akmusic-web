import { STUDIO_INFO, makeWhatsAppUrl } from '../data/studioInfo';
import { IconClock, IconCopy, IconPhone, IconPin, IconWhatsApp } from './Icons';

export default function ContactSection({ showToast }) {
  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied: ${text}`);
    } catch {
      showToast(text);
    }
  };

  return (
    <section id="contact" className="section" style={{ paddingTop: '2rem' }}>
      <div className="container">
        <div className="section-header centered">
          <div className="eyebrow">Visit or Call</div>
          <h2 className="section-title">Contact akmusic.com</h2>
          <p className="section-subtitle">
            Drop by our studio at Chota Bhagara, Porvanchal Chauraha, Prayagraj or reach us instantly on Mobile &amp; WhatsApp.
          </p>
        </div>

        <div className="contact-grid">
          {STUDIO_INFO.phones.map((phone) => (
            <article key={phone.raw} className="contact-card">
              <div className="contact-card-icon">
                <IconPhone size={22} />
              </div>
              <div>
                <h3>{phone.label}</h3>
                <div className="contact-number">{phone.raw}</div>
                <p className="contact-muted">Available for calls &amp; WhatsApp ({phone.display})</p>
              </div>
              <div className="contact-btns">
                <a href={`tel:+91${phone.raw}`} className="btn btn-primary btn-sm">
                  <IconPhone size={14} />
                  Call
                </a>
                <a
                  href={makeWhatsAppUrl(
                    phone.raw,
                    'Hello akmusic.com! I want to discuss a booking / music class enquiry.'
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-whatsapp btn-sm"
                >
                  <IconWhatsApp size={14} />
                  WhatsApp
                </a>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => handleCopy(phone.raw, 'Number')}
                >
                  <IconCopy size={14} />
                  Copy
                </button>
              </div>
            </article>
          ))}

          <article className="contact-card">
            <div className="contact-card-icon">
              <IconClock size={22} />
            </div>
            <div>
              <h3>Studio Hours</h3>
              <div className="contact-number" style={{ fontSize: '1.15rem' }}>
                9:00 AM – 9:00 PM
              </div>
              <p className="contact-muted">
                Open all 7 days (Monday to Sunday). Late-night album &amp; film mixing slots available on prior booking.
              </p>
            </div>
            <div className="contact-btns">
              <a
                href={STUDIO_INFO.mapsQueryUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <IconPin size={14} />
                Open in Maps
              </a>
            </div>
          </article>
        </div>

        <div className="map-banner">
          <div className="map-info">
            <span className="pill pill-gold" style={{ width: 'fit-content' }}>
              Studio Location
            </span>
            <h3>{STUDIO_INFO.address}</h3>
            <p className="contact-muted">
              Located at Chota Bhagara, Porvanchal Chauraha, Prayagraj (Uttar Pradesh — 211002). Easy access for artists, filmmakers, students, and local businesses across Prayagraj.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginTop: '0.4rem' }}>
              <a
                href={STUDIO_INFO.mapsQueryUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-sm"
              >
                <IconPin size={15} />
                Get Directions
              </a>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => handleCopy(STUDIO_INFO.address, 'Address')}
              >
                <IconCopy size={14} />
                Copy Address
              </button>
            </div>
          </div>

          <div className="map-embed">
            <iframe
              title="akmusic.com Studio Map — Purvanchal Chauraha, Chota Baghada, Prayagraj 211002"
              src={STUDIO_INFO.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
