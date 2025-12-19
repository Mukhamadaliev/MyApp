import { useLanguage } from '../contexts/LanguageContext';
import { FaBullseye, FaEye } from 'react-icons/fa';
import Card from '../components/Card';
import './About.css';

function About() {
  const { t } = useLanguage();

  return (
    <div className="about">
      <div className="container">
        <div className="about-header">
          <h1 className="page-title">{t('about.title')}</h1>
          <p className="page-subtitle">{t('about.subtitle')}</p>
        </div>

        <Card className="about-card">
          <p className="about-description">{t('about.description')}</p>
        </Card>

        <div className="values-grid">
          <Card className="value-card">
            <div className="value-icon">
              <FaBullseye />
            </div>
            <h3 className="value-title">{t('about.mission')}</h3>
            <p className="value-text">{t('about.missionText')}</p>
          </Card>

          <Card className="value-card">
            <div className="value-icon">
              <FaEye />
            </div>
            <h3 className="value-title">{t('about.vision')}</h3>
            <p className="value-text">{t('about.visionText')}</p>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default About;
