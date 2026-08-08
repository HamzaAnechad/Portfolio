import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import heroImg from '../assets/hero.png';

function Hero() {
  const { t } = useLanguage();

  return (
    <section id="hero" className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <span className="hero-subtitle">{t.hero.subtitle}</span>
          <h1 className="hero-title">
            {t.hero.title1}<span>{t.hero.title2}</span>{t.hero.title3}
          </h1>
          <p className="hero-desc">{t.hero.desc}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">{t.hero.btnProjects}</a>
            <a href="#contact" className="btn btn-secondary">{t.hero.btnContact}</a>
          </div>
        </div>
        <div className="hero-image">
          <div className="img-glow-wrapper">
            <img src={heroImg} alt="Hero avatar or illustration" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
