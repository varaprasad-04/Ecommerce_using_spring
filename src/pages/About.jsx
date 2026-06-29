import React from 'react';
import { ShieldCheck, Target, Heart, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="container about-page fade-in">
      {/* Hero Section */}
      <section className="about-hero">
        <h1>About NexShop</h1>
        <p className="subtitle">Crafting the future of premium tech and lifestyle shopping.</p>
      </section>

      {/* Intro Grid */}
      <section className="about-intro-grid">
        <div className="intro-text">
          <h2>Our Journey</h2>
          <p>
            Founded in 2026, NexShop started with a simple vision: to bridge the gap between premium quality consumer electronics and lifestyle accessories, and make them accessible to everyone. We carefully source, curate, and check every product to ensure it meets our strict quality standards.
          </p>
          <p>
            Whether you are upgrading your home office, looking for high-performance audio, or elevating your daily wear, NexShop offers an uncompromised experience.
          </p>
        </div>
        <div className="intro-image-container">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80" 
            alt="Team Meeting" 
            className="about-image"
          />
        </div>
      </section>

      {/* Values Section */}
      <section className="about-values">
        <h2>Our Core Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon"><ShieldCheck size={28} /></div>
            <h3>Quality Assurance</h3>
            <p>Every product goes through inspection before listing. Only the best brands make it to our catalog.</p>
          </div>

          <div className="value-card">
            <div className="value-icon"><Target size={28} /></div>
            <h3>Customer First</h3>
            <p>We design our service, shipping, and returns entirely around providing a friction-free experience.</p>
          </div>

          <div className="value-card">
            <div className="value-icon"><Heart size={28} /></div>
            <h3>Curated Selections</h3>
            <p>We don't sell millions of items; we sell the right ones. Our team handpicks tech and apparel that stand out.</p>
          </div>

          <div className="value-card">
            <div className="value-icon"><Award size={28} /></div>
            <h3>Innovation</h3>
            <p>Staying ahead of tech trends so you can experience high-performance tools before anyone else.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
