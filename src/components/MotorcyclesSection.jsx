import React, { useState } from 'react';
import { MOTORCYCLES } from '../data/dealershipData';

const FILTERS = ['All', 'Motorcycle', 'Scooter'];
const INITIAL_VISIBLE_COUNT = 6;

export function MotorcyclesSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const filteredVehicles =
    activeFilter === 'All'
      ? MOTORCYCLES
      : MOTORCYCLES.filter((item) => item.vehicleType === activeFilter);

  const hasMore = filteredVehicles.length > INITIAL_VISIBLE_COUNT;
  const visibleVehicles = showAll
    ? filteredVehicles
    : filteredVehicles.slice(0, INITIAL_VISIBLE_COUNT);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setShowAll(false);
  };

  return (
    <section className="section section-soft" id="motorcycles">
      <div className="container">
        <div className="section-header centered">
          <span className="eyebrow">Featured Lineup</span>
          <h2 className="section-title">Our Motorcycles &amp; Scooters</h2>
          <p className="section-subtitle">
            Explore the Hero Premia lineup available at Singla Hero Premia, Okhla Phase 1.
          </p>

          <div className="lineup-filters" role="tablist" aria-label="Filter vehicles by category">
            {FILTERS.map((filter) => {
              const label =
                filter === 'All' ? 'All Models' : filter === 'Motorcycle' ? 'Motorcycles' : 'Scooters';
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter}
                  className={`lineup-filter-btn ${activeFilter === filter ? 'is-active' : ''}`}
                  onClick={() => handleFilterChange(filter)}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="products-grid">
          {visibleVehicles.map((bike) => (
            <article className="product-card" key={bike.id}>
              <div className="product-img-wrap">
                <img src={bike.image} alt={bike.name} loading="lazy" />
              </div>
              <div className="product-title-bar">
                <h3 className="product-title">{bike.name}</h3>
              </div>
            </article>
          ))}
        </div>

        {hasMore && (
          <div className="lineup-view-all-wrap">
            <button
              type="button"
              className="btn-primary"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? 'Show Less' : 'View All'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
