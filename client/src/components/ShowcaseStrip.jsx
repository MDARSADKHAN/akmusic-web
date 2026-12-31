import { useState } from 'react';

const STUDIO_SUITES = [
  {
    id: 'booth',
    title: 'Acoustic Vocal & Dubbing Booth',
    desc: 'Zero-echo walnut slat room tuned for crisp Hindi, Bhojpuri, and English vocals, narration, lip-sync dubbing, and advertisement voice-overs.',
    badge: '48kHz / 24-bit Broadcast Chain',
    image: '/images/vocal-booth.jpg',
    imageAlt: 'Vocal recording and dubbing booth at akmusic.com',
  },
  {
    id: 'control',
    title: 'Control Room & Album Scoring',
    desc: 'Dedicated mixing desk for album background music, devotional arrangements, independent singles, stems mixing, and streaming loudness mastering.',
    badge: 'Analog Warmth • Clean Mastering',
    image: '/images/hero-studio.jpg',
    imageAlt: 'Mixing console control room at akmusic.com',
  },
  {
    id: 'video',
    title: 'Video Editing & Film Post Suite',
    desc: 'Synchronized 4K multi-cam edits, color grading, kinetic lyrics, short film sound design, and social-ready vertical reels crafted under one roof.',
    badge: '4K DI • Synced Audio & Color',
    image: null,
  },
];

export default function ShowcaseStrip() {
  const [activeId, setActiveId] = useState('booth');
  const current = STUDIO_SUITES.find((s) => s.id === activeId) || STUDIO_SUITES[0];

  return (
    <section id="studio" className="section showcase-section">
      <div className="container showcase-grid">
        <div className="showcase-visual">
          {current.image ? (
            <>
              <img src={current.image} alt={current.imageAlt} />
              <div className="showcase-overlay-card">
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                    {current.title}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Chota Bhagara, Porvanchal Chauraha, Prayagraj 211002
                  </div>
                </div>
                <span className="pill pill-gold">{current.badge}</span>
              </div>
            </>
          ) : (
            <div className="showcase-suite-ui" aria-label="Video editing timeline preview">
              <div className="suite-header">
                <div className="suite-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span>AK_Shortfilm_Final_DI_4K.proj</span>
                <span style={{ color: 'var(--gold-bright)' }}>24 fps</span>
              </div>

              <div className="suite-monitor">
                <div className="timeline-track">
                  <span className="track-label">V2 COLOR</span>
                  <div className="track-bars">
                    <div className="clip video" style={{ width: '44%' }} />
                    <div className="clip video" style={{ width: '28%' }} />
                    <div className="clip video" style={{ width: '24%' }} />
                  </div>
                </div>
                <div className="timeline-track">
                  <span className="track-label">V1 CAM A</span>
                  <div className="track-bars">
                    <div className="clip video" style={{ width: '22%' }} />
                    <div className="clip video" style={{ width: '50%' }} />
                    <div className="clip video" style={{ width: '24%' }} />
                  </div>
                </div>
                <div className="timeline-track">
                  <span className="track-label">A1 VOCAL</span>
                  <div className="track-bars">
                    <div className="clip" style={{ width: '36%' }} />
                    <div className="clip" style={{ width: '42%' }} />
                    <div className="clip" style={{ width: '18%' }} />
                  </div>
                </div>
                <div className="timeline-track">
                  <span className="track-label">A2 BGM</span>
                  <div className="track-bars">
                    <div className="clip sfx" style={{ width: '96%' }} />
                  </div>
                </div>
                <div className="timeline-track">
                  <span className="track-label">A3 SFX</span>
                  <div className="track-bars">
                    <div className="clip sfx" style={{ width: '18%', marginLeft: '14%' }} />
                    <div className="clip sfx" style={{ width: '22%', marginLeft: '18%' }} />
                  </div>
                </div>
              </div>

              <div className="suite-header">
                <span>Export: 4K H.264 / 9:16 Reel / Stereo WAV</span>
                <span className="pill pill-gold">{current.badge}</span>
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="eyebrow">Inside akmusic.com</div>
          <h2 className="section-title">Built for creators, artists &amp; filmmakers.</h2>
          <p className="section-subtitle">
            Switch between our studio rooms to see how your song, advertisement, dubbing session, or short film moves smoothly from mic to final master.
          </p>

          <div className="suite-tabs">
            {STUDIO_SUITES.map((suite) => (
              <button
                key={suite.id}
                type="button"
                className={`suite-tab ${activeId === suite.id ? 'active' : ''}`}
                onClick={() => setActiveId(suite.id)}
              >
                <div className="suite-tab-title">{suite.title}</div>
                <div className="suite-tab-desc">{suite.desc}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
