import { useEffect, useState } from 'react';
import { STUDIO_INFO, makeWhatsAppUrl } from '../data/studioInfo';
import { submitEnquiry } from '../services/api';
import { IconCheck, IconWhatsApp, IconX } from './Icons';

export default function EnquiryModal({ isOpen, initialService, services, onClose, onSaved, showToast }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    interest: initialService?.title || services[0]?.title || 'Music Recording',
    preferredDate: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setForm({
        name: '',
        phone: '',
        interest: initialService?.title || services[0]?.title || 'Music Recording',
        preferredDate: '',
        message: '',
      });
      setError('');
      setSaved(null);
    }
  }, [isOpen, initialService, services]);

  if (!isOpen) return null;

  const selectedService = services.find((s) => s.title === form.interest);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await submitEnquiry({
        type: 'service',
        name: form.name,
        phone: form.phone,
        interest: form.interest,
        preferredDate: form.preferredDate,
        budget: selectedService ? `${selectedService.priceLabel} / ${selectedService.unit}` : '',
        message: form.message,
      });
      setSaved(res.data);
      onSaved(res.data);
      showToast('Booking request saved!');
    } catch (err) {
      setError(err.message || 'Unable to submit booking request.');
    } finally {
      setSubmitting(false);
    }
  };

  const waMessage = `Hello akmusic.com! I want to book: ${form.interest}${
    selectedService ? ` (${selectedService.priceLabel} / ${selectedService.unit})` : ''
  }.\nName: ${form.name || '-'}\nPhone: ${form.phone || '-'}\nPreferred Date: ${
    form.preferredDate || 'Flexible'
  }\nDetails: ${form.message || '-'}`;

  return (
    <div className="backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Book studio service">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="pill pill-gold" style={{ marginBottom: '0.5rem' }}>
              Studio Booking
            </span>
            <h3>Reserve Your Session</h3>
          </div>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close booking dialog">
            <IconX size={18} />
          </button>
        </div>

        {saved ? (
          <div className="form-success">
            <div className="form-success-icon">
              <IconCheck size={22} />
            </div>
            <h4>Booking Request Confirmed!</h4>
            <p>
              We saved your request for <strong>{saved.interest}</strong>. Call/WhatsApp us on{' '}
              <strong>7021699393</strong> for immediate slot lock.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <a
                href={makeWhatsAppUrl(STUDIO_INFO.phones[0].raw, waMessage)}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp-solid btn-full btn-sm"
              >
                <IconWhatsApp size={16} />
                Confirm on WhatsApp (7021699393)
              </a>
              <button type="button" className="btn btn-secondary btn-full btn-sm" onClick={onClose}>
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <form className="form-grid" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="mod-service">Service *</label>
              <select
                id="mod-service"
                value={form.interest}
                onChange={(e) => setForm((p) => ({ ...p, interest: e.target.value }))}
              >
                {services.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title} — {s.priceLabel} / {s.unit}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-row-2">
              <div className="field">
                <label htmlFor="mod-name">Your Name *</label>
                <input
                  id="mod-name"
                  type="text"
                  placeholder="Full name"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="mod-phone">Mobile / WhatsApp *</label>
                <input
                  id="mod-phone"
                  type="tel"
                  placeholder="10-digit number"
                  value={form.phone}
                  onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                  required
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="mod-date">Preferred Shoot / Studio Date</label>
              <input
                id="mod-date"
                type="date"
                value={form.preferredDate}
                onChange={(e) => setForm((p) => ({ ...p, preferredDate: e.target.value }))}
              />
            </div>

            <div className="field">
              <label htmlFor="mod-msg">Project Details</label>
              <textarea
                id="mod-msg"
                placeholder="Number of songs, script duration, shoot location, reference link..."
                value={form.message}
                onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
              />
            </div>

            {error && <div className="form-error">{error}</div>}

            <button type="submit" className="btn btn-primary btn-full" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Booking Request'}
            </button>

            <a
              href={makeWhatsAppUrl(STUDIO_INFO.phones[0].raw, waMessage)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp btn-full btn-sm"
            >
              <IconWhatsApp size={15} />
              Book Instantly via WhatsApp
            </a>
          </form>
        )}
      </div>
    </div>
  );
}
