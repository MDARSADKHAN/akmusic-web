import { useState } from 'react';
import { STUDIO_INFO, makeWhatsAppUrl } from '../data/studioInfo';
import { getServiceIcon, IconCheck, IconWhatsApp } from './Icons';

const CATEGORIES = [
  { id: 'all', label: 'All Services (8)' },
  { id: 'audio', label: 'Audio & Recording' },
  { id: 'video', label: 'Video & Film' },
  { id: 'commercial', label: 'Ads & Jingles' },
];

export default function ServicesSection({ services, onBookService }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleServices =
    activeCategory === 'all'
      ? services
      : services.filter((item) => item.category === activeCategory);

  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">Transparent Rate Card</div>
          <h2 className="section-title">Studio Services &amp; Pricing</h2>
          <p className="section-subtitle">
            Every session includes engineer support and clean broadcast-ready exports.
            Custom packages are available for full albums, short films, and commercial campaigns.
          </p>
        </div>

        <div className="filter-bar">
          <div className="filter-tabs" role="tablist" aria-label="Filter services">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`filter-tab ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <span className="rate-note">Prices in INR (₹) • Starting rates</span>
        </div>

        <div className="services-grid">
          {visibleServices.map((service) => {
            const waMsg = `Hello akmusic.com! I would like to book "${service.title}" (${service.priceLabel} ${service.unit}). Please share available slots.`;
            return (
              <article
                key={service.slug}
                className={`service-card ${service.popular ? 'popular' : ''}`}
              >
                <div className="service-card-head">
                  <div className="service-icon">{getServiceIcon(service.slug)}</div>
                  <span
                    className={`service-category-tag ${
                      service.popular ? 'popular-tag' : ''
                    }`}
                  >
                    {service.popular ? 'Popular' : service.category}
                  </span>
                </div>

                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.shortDescription}</p>

                <div className="service-price-block">
                  <div className="service-price-row">
                    <span className="service-price">{service.priceLabel}</span>
                    <span className="service-unit">/ {service.unit}</span>
                  </div>
                  <div className="service-turnaround">
                    Delivery: {service.turnaround}
                  </div>
                </div>

                <ul className="service-features">
                  {(service.features || []).map((feat) => (
                    <li key={feat}>
                      <IconCheck size={14} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="service-actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onBookService(service)}
                  >
                    Book Now
                  </button>
                  <a
                    href={makeWhatsAppUrl(STUDIO_INFO.phones[0].raw, waMsg)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-whatsapp btn-sm"
                    title={`WhatsApp quote for ${service.title}`}
                    aria-label={`WhatsApp quote for ${service.title}`}
                  >
                    <IconWhatsApp size={15} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
