import React from 'react';

/**
 * Renders the user-supplied official Hero PREMIA logo paired with Singla dealership identity.
 * Uses CSS blend/inversion so the monochrome white-on-black logo integrates cleanly on
 * both the white sticky header (`variant="dark"`) and dark footer (`variant="light"`).
 */
export function HeroPremiaLogo({ variant = 'dark', showDealership = true }) {
  const isLight = variant === 'light';
  const primaryFill = isLight ? '#ffffff' : '#111317';
  const secondaryText = isLight ? '#a1a8b3' : '#525866';
  const dividerColor = isLight ? 'rgba(255,255,255,0.22)' : 'rgba(17,19,23,0.18)';

  return (
    <div className="premia-brand-lockup">
      <div className={`premia-logo-frame ${isLight ? 'is-light' : 'is-dark'}`}>
        <img
          src="/images/logo/hero-premia-logo.jpg"
          alt="Hero PREMIA Logo"
          className="premia-logo-img"
        />
      </div>

      {showDealership && (
        <>
          <span
            className="premia-brand-divider"
            style={{ backgroundColor: dividerColor }}
            aria-hidden="true"
          />
          <span className="premia-brand-dealer">
            <span className="premia-dealer-name" style={{ color: primaryFill }}>
              Singla Hero Premia
            </span>
            <span className="premia-dealer-sub" style={{ color: secondaryText }}>
              Authorized Dealership
            </span>
          </span>
        </>
      )}
    </div>
  );
}
