import React from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { DEALERSHIP_INFO } from '../data/dealershipData';

export function MapSection() {
  return (
    <section className="section-soft map-section" id="location" aria-label="Showroom Map Location">
      <div className="container">
        <div className="map-card">
          <div className="map-card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <MapPin size={20} aria-hidden="true" />
              <div>
                <h3>Singla Hero Premia — Google Maps Location</h3>
                <p>{DEALERSHIP_INFO.address}</p>
              </div>
            </div>

            <a
              href={DEALERSHIP_INFO.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <span>Open in Google Maps</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="map-iframe-wrap">
            <iframe
              title="Singla Hero Premia Showroom Location Map"
              src={DEALERSHIP_INFO.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
