import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Helmet } from 'react-helmet';
import './ServicePage.css';

const SelfRepairing: React.FC = () => {
  const { t, language } = useLanguage();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": language === 'hi' ? 'सेल्फ रिपेयरिंग' : 'Self Repairing',
    "description": language === 'hi' 
      ? 'हर तरह के सेल्फ का काम सलीकेदार तरीके से - दिलबाग ऑटो इलेक्ट्रिक में'
      : 'Professional self repair services at Dilbag Auto Electric - expert mechanics with 20+ years experience',
    "provider": {
      "@type": "AutoRepair",
      "name": "Dilbag Auto Electric",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Shop No. 131, Old Auto Market",
        "addressLocality": "Hisar",
        "addressRegion": "Haryana",
        "postalCode": "125001",
        "addressCountry": "IN"
      },
      "telephone": "+91-94662-46737"
    },
    "areaServed": "Hisar, Haryana, India",
    "serviceType": "Self Repairing",
    "category": "Automotive Repair"
  };

  return (
    <>
      <Helmet>
        <title>
          {language === 'hi' 
            ? 'सेल्फ रिपेयरिंग - दिलबाग ऑटो इलेक्ट्रिक हिसार | Self Repairing Services'
            : 'Self Repairing - Dilbag Auto Electric Hisar | Professional Auto Repair Services'
          }
        </title>
        <meta name="description" content={
          language === 'hi'
            ? 'हिसार में सेल्फ रिपेयरिंग की सर्वोत्तम सेवाएं। 20+ साल का अनुभव, उचित मूल्य, गुणवत्तापूर्ण कार्य। फोन: 94662-46737'
            : 'Best self repair services in Hisar. 20+ years experience, reasonable prices, quality work. Call: 94662-46737'
        } />
        <meta name="keywords" content={
          language === 'hi'
            ? 'सेल्फ रिपेयरिंग, कार रिपेयर हिसार, ऑटो मैकेनिक, सेल्फ सर्विसिंग, कार मरम्मत'
            : 'self repairing, car repair hisar, auto mechanic, self servicing, car maintenance, automotive repair'
        } />
        <meta name="author" content="Dilbag Verma" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content={language} />
        
        {/* Open Graph */}
        <meta property="og:title" content={
          language === 'hi' 
            ? 'सेल्फ रिपेयरिंग - दिलबाग ऑटो इलेक्ट्रिक हिसार'
            : 'Self Repairing - Dilbag Auto Electric Hisar'
        } />
        <meta property="og:description" content={
          language === 'hi'
            ? 'हिसार में सेल्फ रिपेयरिंग की सर्वोत्तम सेवाएं। 20+ साल का अनुभव।'
            : 'Best self repair services in Hisar. 20+ years experience.'
        } />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="http://localhost:3000/services/self-repairing" />
        <meta property="og:locale" content={language === 'hi' ? 'hi_IN' : 'en_US'} />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={
          language === 'hi' 
            ? 'सेल्फ रिपेयरिंग - दिलबाग ऑटो इलेक्ट्रिक'
            : 'Self Repairing - Dilbag Auto Electric'
        } />
        <meta name="twitter:description" content={
          language === 'hi'
            ? 'हिसार में सेल्फ रिपेयरिंग की सर्वोत्तम सेवाएं'
            : 'Best self repair services in Hisar'
        } />
        
        {/* Canonical URL */}
        <link rel="canonical" href="http://localhost:3000/services/self-repairing" />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <div className="service-page">
        <div className="service-hero">
          <div className="container">
            <h1>
              {language === 'hi' ? 'सेल्फ रिपेयरिंग' : 'Self Repairing'}
            </h1>
            <p className="service-subtitle">
              {language === 'hi' 
                ? 'हर तरह के सेल्फ का काम सलीकेदार तरीके से'
                : 'Professional Self Repair Services'
              }
            </p>
          </div>
        </div>

        <div className="container">
          <div className="service-content">
            <div className="service-image-section">
              <img 
                src="/ecm2.jpg" 
                alt={language === 'hi' ? 'सेल्फ रिपेयरिंग' : 'Self Repairing'} 
                className="main-service-image"
              />
            </div>

            <div className="service-details">
              <h2>
                {language === 'hi' 
                  ? 'सेल्फ रिपेयरिंग के बारे में'
                  : 'About Self Repairing'
                }
              </h2>
              
              <p>
                {language === 'hi' 
                  ? 'सेल्फ रिपेयरिंग कार के इंजन और मैकेनिकल सिस्टम की मरम्मत का एक महत्वपूर्ण हिस्सा है। हमारे अनुभवी मैकेनिक 20+ साल के अनुभव के साथ हर तरह के सेल्फ का काम सलीकेदार तरीके से करते हैं।'
                  : 'Self repairing is a crucial aspect of automotive maintenance that involves fixing the engine and mechanical systems of your vehicle. Our experienced mechanics with 20+ years of experience handle all types of self repair work with precision and care.'
                }
              </p>

              <h3>
                {language === 'hi' 
                  ? 'हमारी सेल्फ रिपेयरिंग सेवाएं'
                  : 'Our Self Repair Services'
                }
              </h3>

              <ul className="service-features">
                <li>
                  {language === 'hi' 
                    ? 'इंजन ट्यून-अप और सर्विसिंग'
                    : 'Engine Tune-up and Servicing'
                  }
                </li>
                <li>
                  {language === 'hi' 
                    ? 'फ्यूल सिस्टम रिपेयरिंग'
                    : 'Fuel System Repair'
                  }
                </li>
                <li>
                  {language === 'hi' 
                    ? 'कूलिंग सिस्टम मरम्मत'
                    : 'Cooling System Repair'
                  }
                </li>
                <li>
                  {language === 'hi' 
                    ? 'एग्जॉस्ट सिस्टम रिपेयरिंग'
                    : 'Exhaust System Repair'
                  }
                </li>
                <li>
                  {language === 'hi' 
                    ? 'ट्रांसमिशन सर्विसिंग'
                    : 'Transmission Servicing'
                  }
                </li>
                <li>
                  {language === 'hi' 
                    ? 'ब्रेक सिस्टम रिपेयरिंग'
                    : 'Brake System Repair'
                  }
                </li>
              </ul>

              <h3>
                {language === 'hi' 
                  ? 'क्यों चुनें दिलबाग ऑटो इलेक्ट्रिक?'
                  : 'Why Choose Dilbag Auto Electric?'
                }
              </h3>

              <div className="benefits-grid">
                <div className="benefit-item">
                  <div className="benefit-icon">🔧</div>
                  <h4>
                    {language === 'hi' 
                      ? 'अनुभवी मैकेनिक'
                      : 'Experienced Mechanics'
                    }
                  </h4>
                  <p>
                    {language === 'hi' 
                      ? '20+ साल का अनुभव'
                      : '20+ years of experience'
                    }
                  </p>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">💰</div>
                  <h4>
                    {language === 'hi' 
                      ? 'उचित मूल्य'
                      : 'Reasonable Prices'
                    }
                  </h4>
                  <p>
                    {language === 'hi' 
                      ? 'मार्केट से कम दाम'
                      : 'Less than market price'
                    }
                  </p>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">⚡</div>
                  <h4>
                    {language === 'hi' 
                      ? 'त्वरित सेवा'
                      : 'Quick Service'
                    }
                  </h4>
                  <p>
                    {language === 'hi' 
                      ? 'समय पर काम पूरा'
                      : 'Work completed on time'
                    }
                  </p>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">🛡️</div>
                  <h4>
                    {language === 'hi' 
                      ? 'गारंटी'
                      : 'Warranty'
                    }
                  </h4>
                  <p>
                    {language === 'hi' 
                      ? 'सभी कार्यों पर गारंटी'
                      : 'Warranty on all work'
                    }
                  </p>
                </div>
              </div>

              <div className="cta-section">
                <h3>
                  {language === 'hi' 
                    ? 'अभी संपर्क करें'
                    : 'Contact Us Now'
                  }
                </h3>
                <p>
                  {language === 'hi' 
                    ? 'अपनी कार की सेल्फ रिपेयरिंग के लिए हमसे संपर्क करें'
                    : 'Contact us for your car\'s self repair needs'
                  }
                </p>
                <div className="cta-buttons">
                  <a href="tel:9466246737" className="cta-button call">
                    📞 {language === 'hi' ? 'कॉल करें' : 'Call Now'}
                  </a>
                  <a 
                    href={`https://wa.me/9466246737?text=${encodeURIComponent(
                      language === 'hi' 
                        ? 'नमस्ते! मुझे सेल्फ रिपेयरिंग के लिए जानकारी चाहिए।'
                        : 'Hello! I need information about self repair services.'
                    )}`}
                    className="cta-button whatsapp"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    💬 {language === 'hi' ? 'WhatsApp' : 'WhatsApp'}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SelfRepairing;
