import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const CONSENT_KEY = 'fw_dpdp_consent';

export const ConsentBanner: React.FC = () => {
  const [status, setStatus] = useState<string | null>(() => {
    try {
      return localStorage.getItem(CONSENT_KEY);
    } catch {
      return 'essential';
    }
  });

  if (status) return null;

  const saveChoice = (choice: 'accepted' | 'essential') => {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ignore storage errors
    }
    setStatus(choice);
  };

  return (
    <aside
      role="region"
      aria-label="DPDP Privacy Consent"
      className="dpdp-consent-banner"
    >
      <div className="dpdp-consent-inner">
        <p className="dpdp-consent-text">
          We use essential session storage and edge telemetry to keep Flokwise secure in Bengaluru (BLR1). Read our{' '}
          <Link to="/pages/legal/privacy.html" style={{ textDecoration: 'underline', fontWeight: 600 }}>
            DPDP Privacy Notice
          </Link>
          .
        </p>
        <div className="dpdp-consent-actions">
          <button
            type="button"
            onClick={() => saveChoice('essential')}
            className="dpdp-btn-secondary"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => saveChoice('accepted')}
            className="dpdp-btn-primary"
          >
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
};
