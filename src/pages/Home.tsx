import { useLanguage } from '../contexts/LanguageContext';
import { FaRocket, FaUsers, FaAward } from 'react-icons/fa';
import Button from '../components/Button';
import Card from '../components/Card';
import './Home.css';

function Home() {
  const { t } = useLanguage();

  const features = [
    { icon: <FaRocket />, title: 'Innovation', count: '100+' },
    { icon: <FaUsers />, title: 'Clients', count: '500+' },
    { icon: <FaAward />, title: 'Awards', count: '50+' },
  ];

  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">{t('home.title')}</h1>
            <p className="hero-subtitle">{t('home.subtitle')}</p>
            <p className="hero-description">{t('home.description')}</p>
            <Button variant="primary">{t('home.cta')}</Button>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <div className="features-grid">
            {features.map((feature, index) => (
              <Card key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-count">{feature.count}</h3>
                <p className="feature-title">{feature.title}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
