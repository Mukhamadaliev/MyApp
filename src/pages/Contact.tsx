import { useState, FormEvent } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import Card from '../components/Card';
import Button from '../components/Button';
import './Contact.css';

function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    }, 500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="contact">
      <div className="container">
        <div className="contact-header">
          <h1 className="page-title">{t('contact.title')}</h1>
          <p className="page-subtitle">{t('contact.subtitle')}</p>
        </div>

        <div className="contact-content">
          <Card className="contact-info">
            <h3 className="info-title">{t('contact.info')}</h3>
            <div className="info-item">
              <FaMapMarkerAlt className="info-icon" />
              <div>
                <h4>{t('contact.address')}</h4>
                <p>{t('contact.addressText')}</p>
              </div>
            </div>
            <div className="info-item">
              <FaPhone className="info-icon" />
              <div>
                <h4>{t('contact.phone')}</h4>
                <p>{t('contact.phoneText')}</p>
              </div>
            </div>
            <div className="info-item">
              <FaEnvelope className="info-icon" />
              <div>
                <h4>{t('contact.email')}</h4>
                <p>info@myapp.com</p>
              </div>
            </div>
          </Card>

          <Card className="contact-form-card">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">{t('contact.name')}</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">{t('contact.email')}</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">{t('contact.message')}</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <Button type="submit" variant="primary">
                {t('contact.send')}
              </Button>
              {submitted && (
                <div className="success-message">{t('contact.success')}</div>
              )}
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Contact;
