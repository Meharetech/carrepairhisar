import React, { useState } from 'react'
import { useLanguage } from './contexts/LanguageContext.tsx'
import './App.css'

function App() {
  const { language, setLanguage, t, getLanguageToggleText } = useLanguage()
  const [activeFilter, setActiveFilter] = useState('all')

  const services = [
    {
      id: 'self',
      name: t('service.self.name'),
      description: t('service.self.description'),
      image: '/ecm2.jpg',
      category: 'self'
    },
    {
      id: 'alternator',
      name: t('service.alternator.name'),
      description: t('service.alternator.description'),
      image: '/ecm.jpg',
      category: 'alternator'
    },
    {
      id: 'electric',
      name: t('service.electric.name'),
      description: t('service.electric.description'),
      image: '/Car electrical system repair.jpg',
      category: 'electric'
    },
    {
      id: 'power-steering',
      name: t('service.powerSteering.name'),
      description: t('service.powerSteering.description'),
      image: '/Power Steering Repairing.jpg',
      category: 'power-steering'
    },
    {
      id: 'computer-scanning',
      name: t('service.computerScanning.name'),
      description: t('service.computerScanning.description'),
      image: '/ecm.jpg',
      category: 'computer'
    },
    {
      id: 'ecu-repair',
      name: t('service.ecuRepair.name'),
      description: t('service.ecuRepair.description'),
      image: '/ECU ECM BCM Repairing.jpg',
      category: 'ecu'
    },
    {
      id: 'abs-eps',
      name: t('service.absEps.name'),
      description: t('service.absEps.description'),
      image: '/ABS & EPS Repairing.jpg',
      category: 'abs-eps'
    },
    {
      id: 'driver-repair',
      name: t('service.driverRepair.name'),
      description: t('service.driverRepair.description'),
      image: '/ecm2.jpg',
      category: 'driver'
    }
  ]

  const brands = [
    { name: 'TOYOTA', logo: '🚗' },
    { name: 'TATA', logo: '🚙' },
    { name: 'Mahindra', logo: '🚐' },
    { name: 'HYUNDAI', logo: '🏎️' },
    { name: 'RENAULT', logo: '🚘' }
  ]

  const filteredServices = activeFilter === 'all' 
    ? services 
    : services.filter(service => service.category === activeFilter)

  const handleWhatsApp = () => {
    const message = language === 'hi' 
      ? 'नमस्ते! मुझे कार रिपेयर के लिए जानकारी चाहिए।'
      : 'Hello! I need information about car repair services.'
    const phone = '9466246737'
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank')
  }

  const handleCall = () => {
    window.open('tel:9466246737', '_blank')
  }

  const handleLocation = () => {
    const address = language === 'hi'
      ? 'दुकान नं. 131, पुरानी ऑटो मार्केट, हिसार, हरियाणा'
      : 'Shop No. 131, Old Auto Market, Hisar, Haryana'
    window.open(`https://maps.google.com/?q=${encodeURIComponent(address)}`, '_blank')
  }

  const toggleLanguage = () => {
    setLanguage(language === 'hi' ? 'en' : 'hi')
  }

  return (
    <div className="App">
      {/* Header */}
      <header className="App-header">
        <div className="container">
          <div className="header-content">
            <div className="logo-section">
              <h1>🚗 {t('header.title')}</h1>
              <p className="subtitle">{t('header.subtitle')}</p>
            </div>
            <div className="header-right">
              <div className="contact-info">
                <div className="phone">
                  <span className="icon">📞</span>
                  <span>{t('header.phone')}</span>
                </div>
                <div className="address">
                  <span className="icon">📍</span>
                  <span>{t('header.address')}</span>
                </div>
              </div>
              <button className="language-switcher" onClick={toggleLanguage}>
                <span className="language-icon">🌐</span>
                <span className="language-text">{getLanguageToggleText()}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h2>{t('hero.title')}</h2>
            <p className="hero-note">
              <strong>{t('hero.note').split(':')[0]}:</strong> {t('hero.note').split(':')[1]}
            </p>
            <div className="cta-buttons">
              <button className="cta-primary" onClick={handleCall}>
                {t('hero.callButton')}
              </button>
              <button className="cta-secondary" onClick={handleWhatsApp}>
                {t('hero.whatsappButton')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <h2>{t('services.title')}</h2>
          <p className="section-subtitle">
            {t('services.subtitle')}
          </p>
          
          <div className="service-filters">
            <button 
              className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              {t('services.allServices')}
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'self' ? 'active' : ''}`}
              onClick={() => setActiveFilter('self')}
            >
              {t('services.self')}
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'electric' ? 'active' : ''}`}
              onClick={() => setActiveFilter('electric')}
            >
              {t('services.electric')}
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'computer' ? 'active' : ''}`}
              onClick={() => setActiveFilter('computer')}
            >
              {t('services.computerScanning')}
            </button>
          </div>

          <div className="services-grid">
            {filteredServices.map(service => (
              <div key={service.id} className="service-card">
                <div className="service-image">
                  <img src={service.image} alt={service.name} />
                </div>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="brands-section">
        <div className="container">
          <h2>{t('brands.title')}</h2>
          <div className="brands-grid">
            {brands.map(brand => (
              <div key={brand.name} className="brand-card">
                <div className="brand-logo">{brand.logo}</div>
                <h3>{brand.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2>{t('features.title')}</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🔧</div>
              <h3>{t('features.experiencedMechanic.title')}</h3>
              <p>{t('features.experiencedMechanic.description')}</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💻</div>
              <h3>{t('features.modernScanner.title')}</h3>
              <p>{t('features.modernScanner.description')}</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>{t('features.quickService.title')}</h3>
              <p>{t('features.quickService.description')}</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>{t('features.reasonablePrice.title')}</h3>
              <p>{t('features.reasonablePrice.description')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <h2>{t('contact.title')}</h2>
          <div className="contact-grid">
            <div className="contact-info-card">
              <h3>{t('contact.phone.title')}</h3>
              <div className="phone-number">{t('header.phone')}</div>
              <button className="call-btn" onClick={handleCall}>
                {t('contact.phone.button')}
              </button>
            </div>
            <div className="contact-info-card">
              <h3>{t('contact.address.title')}</h3>
              <p>{t('contact.address.text')}</p>
              <button className="location-btn" onClick={handleLocation}>
                {t('contact.address.button')}
              </button>
            </div>
            <div className="contact-info-card">
              <h3>{t('contact.whatsapp.title')}</h3>
              <p>{t('contact.whatsapp.description')}</p>
              <button className="whatsapp-btn" onClick={handleWhatsApp}>
                {t('contact.whatsapp.button')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="App-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>{t('header.title')}</h3>
              <p>{t('header.subtitle')}</p>
            </div>
            <div className="footer-section">
              <h4>{t('footer.services')}</h4>
              <ul>
                <li>{t('footer.services.self')}</li>
                <li>{t('footer.services.alternator')}</li>
                <li>{t('footer.services.electric')}</li>
                <li>{t('footer.services.computerScanning')}</li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>{t('footer.contact')}</h4>
              <ul>
                <li>📞 {t('header.phone')}</li>
                <li>📍 {t('header.address')}</li>
                <li>{t('footer.workingHours')}</li>
                <li>{t('footer.sundayOpen')}</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>{t('footer.copyright')}</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float Button */}
      <div className="whatsapp-float" onClick={handleWhatsApp}>
        <span className="whatsapp-icon">💬</span>
        <span className="whatsapp-text">WhatsApp</span>
      </div>
    </div>
  )
}

export default App
