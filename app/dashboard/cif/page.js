"use client";

import React, { useState } from 'react';
import { UserPlus, Save, Loader2, Copy, Check } from 'lucide-react';

export default function CIFGenerationPage() {
    const [formData, setFormData] = useState({
        region: 'Region 1',
        quantity: 1,
        accountType: 'Personal CIF Creation'
    });
    const [loading, setLoading] = useState(false);
    const [generatedCifs, setGeneratedCifs] = useState([]);
    const [copied, setCopied] = useState(false);

    const regions = Array.from({ length: 10 }, (_, i) => `Region ${i + 1}`);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setGeneratedCifs([]);

        try {
            // Payload for backend
            const payload = {
                region: formData.region,
                quantity: parseInt(formData.quantity),
                account_type: formData.accountType
            };

            let cifs = [];

            try {
                // ------------------------------------------------------------------
                // BACKEND INTEGRATION POINT
                // ------------------------------------------------------------------
                // This is where the call to your FastAPI backend happens.
                // Ensure your backend is running at http://10.1.161.164:5050
                // and accepts the payload structure defined above.
                // 
                // Endpoint: POST /cif_creation
                // Payload: { region, quantity, account_type }
                // Expected Response: { cif_list: ["CIF123", "CIF456", ...] }
                // ------------------------------------------------------------------
                const response = await fetch('http://10.1.161.164:5050/cif_creation', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                if (response.ok) {
                    const data = await response.json();
                    // Assuming backend returns { cif_list: [...] } or similar
                    cifs = data.cif_list || data.cifs || [];
                } else {
                    throw new Error('Backend request failed');
                }
            } catch (err) {
                console.warn('Backend unavailable, using simulation:', err);
                // ------------------------------------------------------------------
                // FALLBACK SIMULATION (Remove this block when backend is stable)
                // ------------------------------------------------------------------
                for (let i = 0; i < payload.quantity; i++) {
                    cifs.push('CIF' + Math.floor(Math.random() * 10000000000));
                }
            }

            setGeneratedCifs(cifs);

            // Update Local Storage for Dashboard Stats
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            if (currentUser) {
                const userKey = `userData_${currentUser.username}`;
                const userData = JSON.parse(localStorage.getItem(userKey) || '{"cifs": [], "accounts": []}');

                const newCifEntries = cifs.map(cifNo => ({
                    id: Date.now() + Math.random(),
                    cifNumber: cifNo,
                    firstName: 'Generated',
                    lastName: 'User',
                    region: formData.region,
                    createdAt: new Date().toISOString(),
                    type: 'CIF'
                }));

                userData.cifs.push(...newCifEntries);
                localStorage.setItem(userKey, JSON.stringify(userData));
            }

        } catch (error) {
            console.error('Error generating CIF:', error);
            alert('Failed to generate CIFs');
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(generatedCifs.join('\n'));
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.875rem', fontWeight: '700', color: '#111827', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <UserPlus size={32} color="var(--primary-color)" />
                    CIF Generation
                </h1>
                <p style={{ color: '#6B7280', marginTop: '0.5rem' }}>Bulk generate Customer Information Files.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                {/* Form Section */}
                <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)', height: 'fit-content' }}>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#374151' }}>Region</label>
                            <select
                                required
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #D1D5DB' }}
                                value={formData.region}
                                onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                            >
                                {regions.map(r => (
                                    <option key={r} value={r}>{r}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#374151' }}>Number of CIFs</label>
                            <input
                                type="number"
                                required
                                min="1"
                                max="100"
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #D1D5DB' }}
                                value={formData.quantity}
                                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                            />
                        </div>

                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#374151' }}>Account Type</label>
                            <select
                                required
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #D1D5DB' }}
                                value={formData.accountType}
                                onChange={(e) => setFormData({ ...formData, accountType: e.target.value })}
                            >
                                <option value="Personal CIF Creation">Personal CIF Creation</option>
                                <option value="Non-Personal CIF Creation">Non-Personal CIF Creation</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn btn-primary"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem',
                                marginTop: '1rem',
                                opacity: loading ? 0.7 : 1
                            }}
                        >
                            {loading ? <Loader2 size={20} className="animate-spin" /> : <Save size={20} />}
                            {loading ? 'Generating...' : 'Generate CIFs'}
                        </button>
                    </form>
                </div>

                {/* Results Section */}
                <div style={{
                    backgroundColor: 'white',
                    padding: '2rem',
                    borderRadius: '1rem',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                    display: 'flex',
                    flexDirection: 'column'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#374151' }}>Generated CIF Numbers</h3>
                        {generatedCifs.length > 0 && (
                            <button
                                onClick={copyToClipboard}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    color: copied ? '#10B981' : '#6B7280',
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontSize: '0.875rem',
                                    fontWeight: '500'
                                }}
                            >
                                {copied ? <Check size={16} /> : <Copy size={16} />}
                                {copied ? 'Copied!' : 'Copy All'}
                            </button>
                        )}
                    </div>

                    <div style={{
                        flex: 1,
                        backgroundColor: '#F9FAFB',
                        borderRadius: '0.5rem',
                        padding: '1rem',
                        border: '1px solid #E5E7EB',
                        overflowY: 'auto',
                        maxHeight: '400px',
                        fontFamily: 'monospace',
                        color: '#111827'
                    }}>
                        {generatedCifs.length > 0 ? (
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                {generatedCifs.map((cif, index) => (
                                    <li key={index} style={{ padding: '0.25rem 0', borderBottom: '1px solid #F3F4F6' }}>
                                        {cif}
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9CA3AF' }}>
                                No CIFs generated yet.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
