import { makeWhatsAppUrl } from '../data/studioInfo';
import { deleteEnquiry, updateEnquiryStatus } from '../services/api';
import { IconPhone, IconTrash, IconWhatsApp, IconX } from './Icons';

export default function EnquiriesDrawer({
  isOpen,
  enquiries,
  dbMode,
  onClose,
  onRefresh,
  showToast,
}) {
  if (!isOpen) return null;

  const handleStatusChange = async (id, status) => {
    try {
      await updateEnquiryStatus(id, status);
      await onRefresh();
      showToast(`Status updated to ${status}.`);
    } catch (err) {
      showToast(err.message || 'Could not update status.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteEnquiry(id);
      await onRefresh();
      showToast('Enquiry removed.');
    } catch (err) {
      showToast(err.message || 'Could not delete enquiry.');
    }
  };

  return (
    <div
      className="backdrop drawer-mode"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Enquiries Inbox"
    >
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <h3>Studio Enquiries Inbox</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 2 }}>
              Source:{' '}
              <strong style={{ color: dbMode === 'mongodb' ? '#76f7a5' : 'var(--gold-bright)' }}>
                {dbMode === 'mongodb' ? 'MongoDB Connected' : 'Local Fallback Store'}
              </strong>{' '}
              • {enquiries.length} record{enquiries.length === 1 ? '' : 's'}
            </p>
          </div>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close inbox">
            <IconX size={18} />
          </button>
        </div>

        <div className="drawer-body">
          {enquiries.length === 0 ? (
            <div className="empty-state">
              No enquiries yet. Submit the Music Classes Enquiry Form or click &ldquo;Book Now&rdquo; on any service to see entries appear here live from the Node.js API.
            </div>
          ) : (
            enquiries.map((item) => {
              const dateText = item.createdAt
                ? new Date(item.createdAt).toLocaleString('en-IN', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })
                : '';

              return (
                <article key={item._id} className="enquiry-item">
                  <div className="enquiry-item-top">
                    <span className="enquiry-item-name">{item.name}</span>
                    <span className="pill pill-gold" style={{ fontSize: '0.66rem' }}>
                      {item.type}
                    </span>
                  </div>

                  <div className="enquiry-item-meta">
                    <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                      {item.interest}
                    </span>
                    <span>{item.phone}</span>
                    {item.preferredBatch && item.type === 'class' && (
                      <span>{item.preferredBatch}</span>
                    )}
                    {item.preferredDate && <span>Date: {item.preferredDate}</span>}
                    {dateText && <span>{dateText}</span>}
                  </div>

                  {item.message && (
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      “{item.message}”
                    </p>
                  )}

                  <div className="enquiry-item-actions">
                    <select
                      className="status-select"
                      value={item.status || 'new'}
                      onChange={(e) => handleStatusChange(item._id, e.target.value)}
                      aria-label="Enquiry status"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="confirmed">Confirmed</option>
                    </select>

                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <a
                        href={`tel:+91${String(item.phone).replace(/\D/g, '')}`}
                        className="icon-btn"
                        title="Call customer"
                      >
                        <IconPhone size={14} />
                      </a>
                      <a
                        href={makeWhatsAppUrl(
                          String(item.phone),
                          `Hello ${item.name}, thank you for contacting akmusic.com regarding ${item.interest}!`
                        )}
                        target="_blank"
                        rel="noreferrer"
                        className="icon-btn wa"
                        title="Reply on WhatsApp"
                      >
                        <IconWhatsApp size={14} />
                      </a>
                      <button
                        type="button"
                        className="icon-btn"
                        title="Delete enquiry"
                        onClick={() => handleDelete(item._id)}
                      >
                        <IconTrash size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
}
