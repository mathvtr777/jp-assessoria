import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Philosophy from './components/Philosophy';
import About from './components/About';
import Protocol from './components/Protocol';
import Vsl from './components/Vsl';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

function App() {
  return (
    <main className="relative bg-background">
      {/* Visual background elements */}
      <div className="fixed inset-0 pointer-events-none noise-overlay z-50 overflow-hidden" />
      
      {/* Decorative gradients */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[150px] rounded-full pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/10 blur-[150px] rounded-full pointer-events-none z-0" />

      {/* Landing Page Sections */}
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Philosophy />
      <Protocol />
      <Vsl />
      <Pricing />
      <Footer />
    </main>
  );
}

export default App;
