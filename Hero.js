import React from 'react';
import { ArrowRight, Database, Shield } from 'lucide-react';

const Hero = ({ onGetStartedClick }) => {
    return (
        <section style={{
            padding: '6rem 0',
            background: 'linear-gradient(135deg, #f0f4ff 0%, #ffffff 100%)',
            minHeight: 'calc(100vh - 80px)',
            display: 'flex',
            alignItems: 'center'
        }}>
            <div className="container" style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '4rem',
                alignItems: 'center'
            }}>
                <style jsx>{`
          @media (min-width: 992px) {
            .container { grid-template-columns: 1fr 1fr !important; }
          }
        `}</style>

                <div className="animate-fade-in">
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.5rem 1rem',
                        backgroundColor: 'rgba(40, 0, 113, 0.1)',
                        borderRadius: '2rem',
                        marginBottom: '1.5rem',
                        color: 'var(--primary-color)',
                        fontWeight: '600',
                        fontSize: '0.875rem'
                    }}>
                        <Shield size={16} />
                        <span>Secure Test Data Generation</span>
                    </div>

                    <h1 style={{
                        fontSize: '3.5rem',
                        fontWeight: '800',
                        lineHeight: 1.1,
                        marginBottom: '1.5rem',
                        color: '#111827'
                    }}>
                        Generate Banking Data <br />
                        <span style={{ color: 'var(--secondary-color)' }}>With Confidence</span>
                    </h1>

                    <p style={{
                        fontSize: '1.25rem',
                        color: 'var(--text-secondary)',
                        marginBottom: '2.5rem',
                        maxWidth: '600px',
                        lineHeight: 1.6
                    }}>
                        Create realistic, anonymized test data for your banking applications instantly.
                        Secure, compliant, and tailored for SBI development needs.
                    </p>

                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <button className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }} onClick={onGetStartedClick}>
                            Get Started Now <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
                        </button>
                        <button className="btn btn-outline" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}>
                            View Documentation
                        </button>
                    </div>

                    <div style={{ marginTop: '3rem', display: 'flex', gap: '2rem', color: 'var(--text-secondary)' }}>
                        <div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary-color)' }}>10M+</h3>
                            <p>Records Generated</p>
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary-color)' }}>99.9%</h3>
                            <p>Uptime</p>
                        </div>
                    </div>
                </div>

                <div className="animate-fade-in" style={{ animationDelay: '0.2s', display: 'flex', justifyContent: 'center' }}>
                    <div style={{
                        position: 'relative',
                        width: '100%',
                        maxWidth: '500px',
                        aspectRatio: '1/1',
                        background: 'white',
                        borderRadius: '2rem',
                        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                        padding: '2rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1.5rem'
                    }}>
                        {/* Abstract UI Representation */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <div style={{ width: '40%', height: '20px', background: '#f3f4f6', borderRadius: '4px' }}></div>
                            <div style={{ width: '20%', height: '20px', background: '#e5e7eb', borderRadius: '4px' }}></div>
                        </div>

                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem',
                                padding: '1rem',
                                border: '1px solid #f3f4f6',
                                borderRadius: '1rem'
                            }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    background: i % 2 === 0 ? 'rgba(0, 181, 226, 0.1)' : 'rgba(40, 0, 113, 0.1)',
                                    borderRadius: '10px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <Database size={20} color={i % 2 === 0 ? 'var(--secondary-color)' : 'var(--primary-color)'} />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ width: '60%', height: '14px', background: '#f3f4f6', borderRadius: '4px', marginBottom: '0.5rem' }}></div>
                                    <div style={{ width: '40%', height: '10px', background: '#f9fafb', borderRadius: '4px' }}></div>
                                </div>
                            </div>
                        ))}

                        <div style={{
                            position: 'absolute',
                            bottom: '-20px',
                            right: '-20px',
                            background: 'var(--primary-color)',
                            color: 'white',
                            padding: '1.5rem',
                            borderRadius: '1rem',
                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                        }}>
                            <p style={{ fontWeight: '700', fontSize: '1.25rem' }}>Ready to use</p>
                            <p style={{ opacity: 0.9, fontSize: '0.875rem' }}>Instant export to JSON/CSV</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
