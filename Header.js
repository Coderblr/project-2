"use client";

import React from 'react';
import { Menu, X } from 'lucide-react';
import SBILogo from './SBILogo';

const Header = ({ onLoginClick, onRegisterClick }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header style={{
      backgroundColor: 'var(--surface-color)',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      <div className="container" style={{
        height: '80px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--primary-color)'
          }}>
            <SBILogo size={40} />
          </div>
          <div>
            <h1 style={{
              fontSize: '1.25rem',
              fontWeight: '700',
              color: 'var(--primary-color)',
              lineHeight: 1.2
            }}>SBI</h1>
            <span style={{
              fontSize: '0.75rem',
              color: 'var(--text-secondary)',
              fontWeight: '500',
              letterSpacing: '0.05em'
            }}>TEST DATA GEN</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav style={{ display: 'none', gap: '2rem', alignItems: 'center' }} className="desktop-nav">
          <style jsx>{`
            @media (min-width: 768px) {
              .desktop-nav { display: flex !important; }
              .mobile-menu-btn { display: none !important; }
            }
          `}</style>
          <a href="#" style={{ fontWeight: '500', color: 'var(--text-primary)' }}>Home</a>
          <a href="#" style={{ fontWeight: '500', color: 'var(--text-secondary)' }}>Features</a>
          <a href="#" style={{ fontWeight: '500', color: 'var(--text-secondary)' }}>Documentation</a>
          <div style={{ display: 'flex', gap: '1rem', marginLeft: '1rem' }}>
            <button className="btn btn-outline" onClick={onLoginClick}>Login</button>
            <button className="btn btn-primary" onClick={onRegisterClick}>Register</button>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{ background: 'none', border: 'none', padding: '0.5rem' }}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '80px',
          left: 0,
          right: 0,
          backgroundColor: 'var(--surface-color)',
          padding: '1rem',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          <a href="#" style={{ padding: '0.5rem', fontWeight: '500' }}>Home</a>
          <a href="#" style={{ padding: '0.5rem', fontWeight: '500' }}>Features</a>
          <a href="#" style={{ padding: '0.5rem', fontWeight: '500' }}>Documentation</a>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
            <button className="btn btn-outline" onClick={() => { onLoginClick(); setIsMenuOpen(false); }}>Login</button>
            <button className="btn btn-primary" onClick={() => { onRegisterClick(); setIsMenuOpen(false); }}>Register</button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
