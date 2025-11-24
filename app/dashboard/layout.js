import React from 'react';
import Sidebar from '@/components/Sidebar';

export default function DashboardLayout({ children }) {
    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#F9FAFB' }}>
            <Sidebar />
            <main style={{
                marginLeft: '280px',
                padding: '2rem',
                minHeight: '100vh'
            }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    {children}
                </div>
            </main>
        </div>
    );
}
