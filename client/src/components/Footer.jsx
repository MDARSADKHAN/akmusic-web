import { STUDIO_INFO, makeWhatsAppUrl } from '../data/studioInfo';

export default function Footer({ dbMode }) {
  const year = new Date().getFullYear();

  const statusLabel =
    dbMode === 'mongodb'
      ? 'MongoDB Connected'
      : dbMode === 'local-json-fallback'
      ? 'API Live • Local Fallback'
      : 'Offline Preview Mode';

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#top" className="brand" style={{ marginBottom: '0.9rem' }}>
              <span className="brand-mark brand-mark-lg">
                <img
                  src="/images/akmusic-logo.jpg"
                  alt="AK Music logo"
                  className="brand-logo-img"
                />
              </span>
              <span>
                akmusic<span className="brand-domain">.com</span>
              </span>
            </a>
            <p style={{ maxWidth: '300px', lineHeight: 1.6 }}>
              Music recording, dubbing, album background music, advertisement jingles, video editing, shortfilm &amp; film shooting, and music classes in Prayagraj.
            </p>
          </div>

          <div>
            <h4>Audio &amp; Ads</h4>
            <ul>
              <li><a href="#services">Music Recording</a></li>
              <li><a href="#services">Album Background Music</a></li>
              <li><a href="#services">Dubbing &amp; Voice-Over</a></li>
              <li><a href="#services">Advertisement Recording</a></li>
            </ul>
          </div>

          <div>
            <h4>Video &amp; Academy</h4>
            <ul>
              <li><a href="#services">Video Editing</a></li>
              <li><a href="#services">Shooting &amp; Shortfilm</a></li>
              <li><a href="#services">Film Production</a></li>
              <li><a href="#classes">Music Classes &amp; Enquiry</a></li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul>
              <li>
                <a href="tel:+917021699393">Call: 7021699393</a>
              </li>
              <li>
                <a href="tel:+919454220102">Call: 9454220102</a>
              </li>
              <li>
                <a
                  href={makeWhatsAppUrl(
                    STUDIO_INFO.phones[0].raw,
                    'Hello akmusic.com!'
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp: 7021699393
                </a>
              </li>
              <li>
                <p style={{ marginTop: '0.3rem' }}>{STUDIO_INFO.address}</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} akmusic.com • Chota Bhagara, Porvanchal Chauraha, Prayagraj 211002</span>
          <span className="db-status" title="Backend database connection mode">
            <span
              className={`db-dot ${
                dbMode === 'mongodb' ? 'mongo' : dbMode === 'offline' ? 'offline' : ''
              }`}
            />
            {statusLabel}
          </span>
        </div>
      </div>
    </footer>
  );
}
