import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { fetchServices, Service } from '../data/mockData';
import { FaCode, FaMobileAlt, FaCloud, FaPalette, FaBullhorn, FaLightbulb } from 'react-icons/fa';
import Card from '../components/Card';
import './Services.css';

const iconMap: Record<string, JSX.Element> = {
  FaCode: <FaCode />,
  FaMobileAlt: <FaMobileAlt />,
  FaCloud: <FaCloud />,
  FaPalette: <FaPalette />,
  FaBullhorn: <FaBullhorn />,
  FaLightbulb: <FaLightbulb />,
};

function Services() {
  const { language, t } = useLanguage();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchServices().then((data) => {
      setServices(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="services">
      <div className="container">
        <div className="services-header">
          <h1 className="page-title">{t('services.title')}</h1>
          <p className="page-subtitle">{t('services.subtitle')}</p>
        </div>

        {loading ? (
          <div className="loading">
            <p>{t('services.loading')}</p>
          </div>
        ) : (
          <div className="services-grid">
            {services.map((service) => (
              <Card key={service.id} className="service-card">
                <div className="service-icon">
                  {iconMap[service.icon]}
                </div>
                <h3 className="service-title">{service.title[language]}</h3>
                <p className="service-description">{service.description[language]}</p>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Services;
