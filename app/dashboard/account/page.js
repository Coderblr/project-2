"use client";

import React, { useState } from 'react';
import { CreditCard, Save } from 'lucide-react';

export default function AccountCreationPage() {
    const [formData, setFormData] = useState({
        accountType: 'Savings',
        cifNumber: '',
        initialDeposit: '',
        branchCode: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            if (!currentUser) {
                alert('Please login first');
                return;
            }

            const userKey = `userData_${currentUser.username}`;
            const userData = JSON.parse(localStorage.getItem(userKey) || '{"cifs": [], "accounts": []}');

            // ------------------------------------------------------------------
            // BACKEND INTEGRATION POINT
            // ------------------------------------------------------------------
            // Replace the localStorage logic below with an API call to your backend.
            // 
            // Example:
            // const response = await fetch('http://10.1.161.164:5050/account_creation', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(formData)
            // });
            // const newAccount = await response.json();
            // ------------------------------------------------------------------

            const newAccount = {
                ...formData,
                id: Date.now(),
                accountNumber: 'SBIN' + Math.floor(Math.random() * 10000000000),
                createdAt: new Date().toISOString(),
                type: 'Account'
            };

            userData.accounts.push(newAccount);
            localStorage.setItem(userKey, JSON.stringify(userData));

            console.log('Created Account:', newAccount);
            alert(`Account Created Successfully! Account Number: ${newAccount.accountNumber}`);

            // Reset form
            setFormData({
                accountType: 'Savings',
                cifNumber: '',
                initialDeposit: '',
                branchCode: ''
            });

        } catch (error) {
            console.error('Error creating account:', error);
            alert('Failed to create account');
        }
    };

    return (
        <div>
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.875rem', fontWeight: '700', color: '#111827', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <CreditCard size={32} color="var(--primary-color)" />
                    Account Creation
                </h1>
                <p style={{ color: '#6B7280', marginTop: '0.5rem' }}>Open new bank accounts linked to existing CIFs.</p>
            </div>

            <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}>
                <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div style={{ gridColumn: '1 / -1' }}>
                        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem', color: '#374151' }}>Account Details</h3>
                    </div>

                    <div className="form-group">
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#374151' }}>Account Type</label>
                        <select
                            required
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #D1D5DB' }}
                            value={formData.accountType}
                            onChange={(e) => setFormData({ ...formData, accountType: e.target.value })}
                        >
                            <option value="Savings">Savings Account</option>
                            <option value="Current">Current Account</option>
                            <option value="Fixed Deposit">Fixed Deposit</option>
                            <option value="Recurring Deposit">Recurring Deposit</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#374151' }}>CIF Number</label>
                        <input
                            type="text"
                            required
                            placeholder="Enter CIF Number"
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #D1D5DB' }}
                            value={formData.cifNumber}
                            onChange={(e) => setFormData({ ...formData, cifNumber: e.target.value })}
                        />
                    </div>

                    <div className="form-group">
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#374151' }}>Branch Code</label>
                        <input
                            type="text"
                            required
                            placeholder="e.g., 00123"
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #D1D5DB' }}
                            value={formData.branchCode}
                            onChange={(e) => setFormData({ ...formData, branchCode: e.target.value })}
                        />
                    </div>

                    <div className="form-group">
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#374151' }}>Initial Deposit (₹)</label>
                        <input
                            type="number"
                            required
                            min="0"
                            placeholder="0.00"
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #D1D5DB' }}
                            value={formData.initialDeposit}
                            onChange={(e) => setFormData({ ...formData, initialDeposit: e.target.value })}
                        />
                    </div>

                    <div style={{ gridColumn: '1 / -1', marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                        <button type="submit" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Save size={20} />
                            Create Account
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
