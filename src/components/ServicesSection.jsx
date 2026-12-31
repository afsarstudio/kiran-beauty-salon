'use client';

import { useState } from 'react';
import { SERVICES_LIST } from '@/data/salon';

const FILTERS = [
  { id: 'all', label: 'All Rituals' },
  { id: 'hair', label: 'Hair' },
  { id: 'skin', label: 'Skin & Body' },
  { id: 'bridal', label: 'Bridal & Glam' },
];

export default function ServicesSection({ onSelectService }) {
  const [filter, setFilter] = useState('all');
  const [activeId, setActiveId] = useState('coloring');

  const visibleServices = SERVICES_LIST.filter(
    (item) => filter === 'all' || item.category === filter
  );

  const handleFilterChange = (nextFilter) => {
    setFilter(nextFilter);
    const firstMatch = SERVICES_LIST.find(
      (item) => nextFilter === 'all' || item.category === nextFilter
    );
    if (firstMatch) setActiveId(firstMatch.id);
  };

  return (
    <section
      className="section services-section"
      id="services"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <div className="watermark-heading reveal-up">
          <span className="bg-word" aria-hidden="true">
            services
          </span>
          <span className="script-word" aria-hidden="true">
            We Offer
          </span>
          <h2 id="services-heading" className="sr-only">
            Services We Offer
          </h2>
          <p className="services-lead">
            Expert Care for Every Hair Type,
            <br />
            Skin Tone and Celebration
          </p>
        </div>

        <div className="filter-row" role="tablist" aria-label="Filter services by category">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={`filter-pill${filter === f.id ? ' is-active' : ''}`}
              onClick={() => handleFilterChange(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="services-list">
          {visibleServices.map((service) => {
            const isActive = activeId === service.id;
            return (
              <div
                key={service.id}
                className={`service-row${isActive ? ' is-active' : ''}`}
                onMouseEnter={() => setActiveId(service.id)}
                onClick={() => {
                  setActiveId(service.id);
                  onSelectService(service.id);
                }}
              >
                <div className="service-thumb">
                  <img
                    src={service.image}
                    alt={service.alt}
                    width={320}
                    height={220}
                    loading="lazy"
                  />
                </div>
                <div className="service-info">
                  <div className="service-title-line">
                    <span className="sparkle" aria-hidden="true">
                      ✧
                    </span>
                    <h3>{service.title}</h3>
                    {service.popular && <span className="popular-dot">Popular</span>}
                  </div>
                  <p>{service.shortDesc}</p>
                </div>
                <div className="service-action">
                  <span className="service-duration">{service.duration}</span>
                  <button
                    type="button"
                    className="btn-row"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectService(service.id);
                    }}
                  >
                    Read More
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
