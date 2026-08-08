import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

function Contact() {
  const { t } = useLanguage();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setFormSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormSubmitted(false), 5000);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2 className="section-title">
          {t.contact.title1}<span>{t.contact.title2}</span>
        </h2>
        
        <div className="contact-grid">
          {/* Contact Info Card */}
          <div className="contact-info">
            <h3>{t.contact.title}</h3>
            <p>{t.contact.desc}</p>
            
            <div className="info-items">
              <div className="info-item">
                <span className="info-icon">📧</span>
                <div>
                  <h4>{t.contact.email}</h4>
                  <a href="mailto:hamza.anechad01@gmail.com">hamza.anechad01@gmail.com</a>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">📍</span>
                <div>
                  <h4>{t.contact.location}</h4>
                  <p>{t.contact.locationVal}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className="contact-form-wrapper">
            {formSubmitted ? (
              <div className="success-message">
                <span className="success-icon">✓</span>
                <h3>{t.contact.successTitle}</h3>
                <p>{t.contact.successDesc}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">{t.contact.labelName}</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                    placeholder={t.contact.placeholderName}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">{t.contact.labelEmail}</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleChange}
                    required 
                    placeholder={t.contact.placeholderEmail}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">{t.contact.labelMessage}</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    value={formData.message}
                    onChange={handleChange}
                    required 
                    rows="5" 
                    placeholder={t.contact.placeholderMessage}
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary submit-btn">{t.contact.btnSubmit}</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
