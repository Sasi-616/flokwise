import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { ChevronCircle } from '../components/ChevronCircle';

export const NotFoundPage: React.FC = () => (
  <Layout>
    <section className="section" style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
      <div className="container" style={{ maxWidth: '680px', textAlign: 'center' }}>
        <span className="pill-badge" style={{ marginBottom: '1rem' }}>404 &middot; PAGE NOT FOUND</span>
        <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)', marginBottom: '0.85rem' }}>
          We couldn&apos;t find that page
        </h1>
        <p className="text-lead" style={{ marginBottom: '2rem' }}>
          The link may have moved during our clean-URL upgrade. Jump straight to what you need below.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          <Link to="/" className="btn btn-dark-cta">
            Back to Home
            <ChevronCircle />
          </Link>
          <Link to="/payroll" className="btn btn-secondary">
            Payroll Engine
          </Link>
          <Link to="/pricing" className="btn btn-secondary">
            Flat Pricing
          </Link>
          <Link to="/docs" className="btn btn-secondary">
            Help Center
          </Link>
        </div>
      </div>
    </section>
  </Layout>
);
