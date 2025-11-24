"use client";

import React from 'react';
import { Twitter, Linkedin, Github } from 'lucide-react';
import SBILogo from './SBILogo';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'white', borderTop: '1px solid var(--border-color)', padding: '4rem 0 2rem' }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '3rem',
                    marginBottom: '3rem'
                }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                            <div style={{
                                width: '32px',
                                height: '32px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'var(--primary-color)'
                            }}>
                                <SBILogo size={32} />
                            </div>
                            <span style={{ fontWeight: '700', color: 'var(--primary-color)' }}>SBI Test Data</span>
                        </div>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                            Empowering developers with secure, reliable, and instant banking test data generation.
                        </p>
                    </div>

                    <div>
                        <h4 style={{ fontWeight: '600', marginBottom: '1.5rem' }}>Product</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--text-secondary)' }}>
                            <a href="#">Features</a>
                            <a href="#">Integrations</a>
                            <a href="#">Pricing</a>
                            <a href="#">Changelog</a>
                        </div>
                    </div>

                    <div>
                        <h4 style={{ fontWeight: '600', marginBottom: '1.5rem' }}>Resources</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--text-secondary)' }}>
                            <a href="#">Documentation</a>
                            <a href="#">API Reference</a>
                            <a href="#">Community</a>
                            <a href="#">Help Center</a>
                        </div>
                    </div>

                    <div>
                        <h4 style={{ fontWeight: '600', marginBottom: '1.5rem' }}>Legal</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--text-secondary)' }}>
                            <a href="#">Privacy Policy</a>
                            <a href="#">Terms of Service</a>
                            <a href="#">Security</a>
                        </div>
                    </div>
                </div>

                <div style={{
                    borderTop: '1px solid var(--border-color)',
                    paddingTop: '2rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                }}>
                    <style jsx>{`
            @media (min-width: 768px) {
              div:last-child { flex-direction: row !important; }
            }
          `}</style>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                        © {new Date().getFullYear()} SBI Test Data Gen. All rights reserved.
                    </p>
                    <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-secondary)' }}>
                        <Twitter size={20} />
                        <Linkedin size={20} />
                        <Github size={20} />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
