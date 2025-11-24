"use client";

import React, { useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import AuthModal from '../components/AuthModal';
import Footer from '../components/Footer';

export default function Home() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');

  const openLogin = () => {
    setAuthMode('login');
    setIsAuthModalOpen(true);
  };

  const openRegister = () => {
    setAuthMode('register');
    setIsAuthModalOpen(true);
  };

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header onLoginClick={openLogin} onRegisterClick={openRegister} />

      <div style={{ flex: 1 }}>
        <Hero onGetStartedClick={openRegister} />
      </div>

      <Footer />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authMode}
      />
    </main>
  );
}
