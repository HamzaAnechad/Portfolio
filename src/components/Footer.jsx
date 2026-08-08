import React from 'react';
import { useLanguage } from '../context/LanguageContext';

function Footer() {
  const { locale, t } = useLanguage();
  const brandName = locale === 'ar' ? 'أعمالي' : locale === 'fr' ? 'MesProjets' : 'MyWork';

  return (
    <footer className="footer">
      <div className="footer-container">
        <a href="#hero" className="logo">
          <span>{brandName}</span>.dev
        </a>
        <div className="footer-socials">
          <a href="https://github.com/HamzaAnechad" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/hamza-anechad-2726b4400/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://x.com/AnechadHam5910" target="_blank" rel="noopener noreferrer">Twitter</a>
        </div>
        <p className="copyright">
          &copy; {new Date().getFullYear()} {brandName}.dev. {t.footer.copyright}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
