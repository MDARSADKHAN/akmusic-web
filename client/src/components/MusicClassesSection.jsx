import { useState } from 'react';
import { STUDIO_INFO, makeWhatsAppUrl } from '../data/studioInfo';
import { submitEnquiry } from '../services/api';
import { IconCheck, IconWhatsApp } from './Icons';

export default function MusicClassesSection({ classes, services, onEnquirySaved, showToast }) {
  const [selectedClass, setSelectedClass] = useState(
    classes[0]?.title || 'Vocal & Singing Classes'
  );
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    interest: classes[0]?.title || 'Vocal & Singing Classes',
    preferredBatch: 'Evening Batch (4–8 PM)',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const handleSelectCard = (courseTitle) => {
    setSelectedClass(courseTitle);
    setForm((prev) => ({ ...prev, interest: courseTitle }));
    setSubmittedRecord(null);
    setError('');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const response = await submitEnquiry({
        ...form,
        type: classes.some((c) => c.title === form.interest) ? 'class' : 'service',
      });
      setSubmittedRecord(response.data);
      onEnquirySaved(response.data);
      showToast('Enquiry submitted! We will contact you shortly.');
      setForm((prev) => ({
        ...prev,
        name: '',
        phone: '',
        email: '',
        message: '',
      }));
    } catch (err) {
      setError(err.message || 'Could not submit enquiry. Please WhatsApp us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const waEnquiryMessage = submittedRecord
    ? `Hello akmusic.com! I just submitted a Music Class enquiry.\nName: ${submittedRecord.name}\nPhone: ${submittedRecord.phone}\nInterest: ${submittedRecord.interest}\nBatch: ${submittedRecord.preferredBatch}\n${submittedRecord.message ? `Note: ${submittedRecord.message}` : ''}`
    : `Hello akmusic.com! I want to enquire about ${form.interest} (${form.preferredBatch}) at Chota Bhagara, Porvanchal Chauraha, Prayagraj.`;

  return (
    <section id="classes" className="section">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">AK Music Academy</div>
          <h2 className="section-title">Music Classes &amp; Enquiry Form</h2>
          <p className="section-subtitle">
            Structured training for beginners, school/college students, and aspiring recording artists — taught right inside our Prayagraj studio with real microphone and instrument practice.
          </p>
        </div>

        <div className="classes-layout">
          <div>
            <div className="class-photo-card">
              <img
                src="/images/music-class.jpg"
                alt="Music academy instruments and studio classroom at akmusic.com"
              />
              <div className="class-photo-caption">
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.15rem' }}>
                    Learn in a Real Recording Environment
                  </div>
                  <div className="class-caption-sub">
                    Small batches • Practical studio sessions • Flexible timings
                  </div>
                </div>
                <span className="pill pill-gold">Trial Class Available</span>
              </div>
            </div>

            <div className="classes-list">
              {classes.map((course, idx) => (
                <article
                  key={course.slug}
                  className={`class-card ${
                    selectedClass === course.title ? 'selected' : ''
                  } ${idx === classes.length - 1 && classes.length % 2 === 1 ? 'full-span' : ''}`}
                >
                  <div className="class-card-top">
                    <span className="class-level">{course.level}</span>
                    <span className="class-fee">{course.feeLabel}</span>
                  </div>
                  <h3>{course.title}</h3>
                  <p>{course.description}</p>
                  <div className="class-meta">
                    {course.duration} • {course.schedule}
                  </div>
                  <button
                    type="button"
                    className={`btn btn-sm ${
                      selectedClass === course.title ? 'btn-primary' : 'btn-secondary'
                    }`}
                    onClick={() => handleSelectCard(course.title)}
                  >
                    {selectedClass === course.title ? 'Selected in Form' : 'Enquire for This Class'}
                  </button>
                </article>
              ))}
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="enquiry-card" id="enquiry-form">
            <span className="pill pill-gold" style={{ marginBottom: '0.85rem' }}>
              Admission &amp; Studio Enquiry
            </span>
            <h3>Send Your Enquiry</h3>
            <p className="enquiry-card-sub">
              Submit your details below — saved directly to our backend database. We’ll call or WhatsApp you from <strong>7021699393</strong> / <strong>9454220102</strong>.
            </p>

            {submittedRecord ? (
              <div className="form-success">
                <div className="form-success-icon">
                  <IconCheck size={22} />
                </div>
                <h4>Enquiry Received!</h4>
                <p>
                  Thank you, <strong>{submittedRecord.name}</strong>. Your enquiry for{' '}
                  <strong>{submittedRecord.interest}</strong> ({submittedRecord.preferredBatch}) has been recorded.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <a
                    href={makeWhatsAppUrl(STUDIO_INFO.phones[1].raw, waEnquiryMessage)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-whatsapp-solid btn-full btn-sm"
                  >
                    <IconWhatsApp size={16} />
                    Also Send on WhatsApp (9454220102)
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary btn-full btn-sm"
                    onClick={() => setSubmittedRecord(null)}
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form className="form-grid" onSubmit={handleSubmit} noValidate>
                <div className="field">
                  <label htmlFor="enq-name">Full Name *</label>
                  <input
                    id="enq-name"
                    name="name"
                    type="text"
                    placeholder="e.g. Rahul Verma"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-row-2">
                  <div className="field">
                    <label htmlFor="enq-phone">Mobile / WhatsApp *</label>
                    <input
                      id="enq-phone"
                      name="phone"
                      type="tel"
                      placeholder="10-digit number"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="enq-email">Email (Optional)</label>
                    <input
                      id="enq-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="enq-interest">Select Class or Service *</label>
                  <select
                    id="enq-interest"
                    name="interest"
                    value={form.interest}
                    onChange={handleChange}
                  >
                    <optgroup label="Music Classes">
                      {classes.map((c) => (
                        <option key={c.slug} value={c.title}>
                          {c.title} ({c.feeLabel})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Studio Services">
                      {services.map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title} ({s.priceLabel} / {s.unit})
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="enq-batch">Preferred Batch / Timing</label>
                  <select
                    id="enq-batch"
                    name="preferredBatch"
                    value={form.preferredBatch}
                    onChange={handleChange}
                  >
                    <option value="Morning Batch (7–10 AM)">Morning Batch (7–10 AM)</option>
                    <option value="Afternoon Slot (12–4 PM)">Afternoon Slot (12–4 PM)</option>
                    <option value="Evening Batch (4–8 PM)">Evening Batch (4–8 PM)</option>
                    <option value="Weekend Batch">Weekend Batch</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="enq-message">Message / Experience Level</label>
                  <textarea
                    id="enq-message"
                    name="message"
                    placeholder="Share your goals, age group, or song/project details..."
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                {error && <div className="form-error">{error}</div>}

                <button
                  type="submit"
                  className="btn btn-primary btn-full"
                  disabled={submitting}
                >
                  {submitting ? 'Saving Enquiry...' : 'Submit Enquiry'}
                </button>
              </form>
            )}

            <div className="enquiry-alt-cta">
              <div className="enquiry-alt-label">Prefer instant reply on WhatsApp?</div>
              <a
                href={makeWhatsAppUrl(STUDIO_INFO.phones[1].raw, waEnquiryMessage)}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp btn-full btn-sm"
              >
                <IconWhatsApp size={15} />
                WhatsApp 9454220102
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
