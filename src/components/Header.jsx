import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { locale, changeLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#hero" className="logo">
          <span>{locale === 'ar' ? 'أعمالي' : locale === 'fr' ? 'MesProjets' : 'MyWork'}</span>.dev
        </a>
        <nav className="nav-links">
          <a href="#hero">{t.nav.home}</a>
          <a href="#about">{t.nav.about}</a>
          <a href="#projects">{t.nav.projects}</a>
          <a href="#contact" className="nav-btn">{t.nav.contact}</a>
          
          {/* Language Switcher */}
          <div className="lang-switcher">
            <button 
              className={`lang-btn ${locale === 'ar' ? 'active' : ''}`} 
              onClick={() => changeLanguage('ar')}
            >
              AR
            </button>
            <button 
              className={`lang-btn ${locale === 'fr' ? 'active' : ''}`} 
              onClick={() => changeLanguage('fr')}
            >
              FR
            </button>
            <button 
              className={`lang-btn ${locale === 'en' ? 'active' : ''}`} 
              onClick={() => changeLanguage('en')}
            >
              EN
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
