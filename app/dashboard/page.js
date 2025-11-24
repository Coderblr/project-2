"use client";
import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Users, CreditCard, Activity, User, Building } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [stats, setStats] = useState({ cifs: 0, accounts: 0, requests: 0 });
    const [recentActivity, setRecentActivity] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);

            // Load user specific data
            const userKey = `userData_${parsedUser.username}`;
            const userData = JSON.parse(localStorage.getItem(userKey) || '{"cifs": [], "accounts": []}');

            // ------------------------------------------------------------------
            // BACKEND INTEGRATION POINT
            // ------------------------------------------------------------------
            // Replace the localStorage fetching above with API calls to get real stats.
            // 
            // Example:
            // const statsResponse = await fetch(`http://10.1.161.164:5050/stats/${parsedUser.username}`);
            // const statsData = await statsResponse.json();
            // setStats(statsData);
            // ------------------------------------------------------------------

            setStats({
                cifs: userData.cifs.length,
                accounts: userData.accounts.length,
                requests: userData.cifs.length + userData.accounts.length // Simulated API requests count
            });
            // Merge and sort activity
            const activities = [
                ...userData.cifs.map(c => ({ ...c, type: 'CIF', title: 'New CIF Generated', desc: `${c.firstName} ${c.lastName} - ${c.cifNumber}` })),
                ...userData.accounts.map(a => ({ ...a, type: 'Account', title: 'New Account Created', desc: `${a.accountType} - ${a.accountNumber}` }))
            ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);

            setRecentActivity(activities);

        } else {
            router.push('/');
        }
        setLoading(false);
    }, [router]);

    if (loading) return <div style={{ padding: '2rem' }}>Loading...</div>;
    if (!user) return null;

    return (
        <div>
            <h1 style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '2rem', color: '#111827' }}>Dashboard Overview</h1>

            {/* Profile Card */}
            <div style={{
                backgroundColor: 'white',
                padding: '2rem',
                borderRadius: '1rem',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                marginBottom: '3rem',
                display: 'flex',
                alignItems: 'center',
                gap: '2rem',
                flexWrap: 'wrap'
            }}>
                <div style={{
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    backgroundColor: '#E0E7FF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#4F46E5',
                    fontSize: '2.5rem',
                    fontWeight: '700',
                    flexShrink: 0
                }}>
                    {user.firstName?.[0]}{user.lastName?.[0]}
                </div>
                <div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#111827', marginBottom: '0.5rem' }}>
                        {user.firstName} {user.lastName}
                    </h2>
                    <div style={{ display: 'flex', gap: '1.5rem', color: '#6B7280', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <User size={18} />
                            <span>{user.username}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Building size={18} />
                            <span>{user.departmentCode}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                {[
                    { label: 'Total CIFs Generated', value: stats.cifs, icon: Users, color: '#2563EB' },
                    { label: 'Accounts Created', value: stats.accounts, icon: CreditCard, color: '#10B981' },
                    { label: 'API Requests', value: stats.requests, icon: Activity, color: '#8B5CF6' },
                ].map((stat, i) => (
                    <div key={i} style={{
                        backgroundColor: 'white',
                        padding: '1.5rem',
                        borderRadius: '1rem',
                        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem'
                    }}>
                        <div style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '0.75rem',
                            backgroundColor: `${stat.color}20`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: stat.color
                        }}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p style={{ color: '#6B7280', fontSize: '0.875rem', fontWeight: '500' }}>{stat.label}</p>
                            <p style={{ fontSize: '1.5rem', fontWeight: '700', color: '#111827' }}>{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Activity */}
            <div style={{ backgroundColor: 'white', borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827' }}>Recent Activity</h2>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {recentActivity.length > 0 ? (
                        recentActivity.map((item, i) => (
                            <div key={i} style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '1rem',
                                backgroundColor: '#F9FAFB',
                                borderRadius: '0.75rem'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '50%',
                                        backgroundColor: item.type === 'CIF' ? '#DBEAFE' : '#D1FAE5',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: item.type === 'CIF' ? '#2563EB' : '#10B981'
                                    }}>
                                        {item.type === 'CIF' ? <Users size={20} /> : <CreditCard size={20} />}
                                    </div>
                                    <div>
                                        <p style={{ fontWeight: '500', color: '#111827' }}>{item.title}</p>
                                        <p style={{ fontSize: '0.875rem', color: '#6B7280' }}>{item.desc}</p>
                                    </div>
                                </div>
                                <span style={{ fontSize: '0.875rem', color: '#6B7280' }}>
                                    {new Date(item.createdAt).toLocaleTimeString()}
                                </span>
                            </div>
                        ))
                    ) : (
                        <div style={{ textAlign: 'center', padding: '3rem', color: '#6B7280' }}>
                            <p>No recent activity to show.</p>
                            <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>Start by generating a CIF or creating an account.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
