import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Helmet } from 'react-helmet';
import './ServicePage.css';

const ECURepairing: React.FC = () => {
  const { t, language } = useLanguage();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": language === 'hi' ? 'ECU/ECM/BCM रिपेयरिंग' : 'ECU/ECM/BCM Repairing',
    "description": language === 'hi' 
      ? 'इलेक्ट्रॉनिक कंट्रोल यूनिट की मरम्मत - दिलबाग ऑटो इलेक्ट्रिक में'
      : 'Electronic Control Unit repair services at Dilbag Auto Electric - expert ECU diagnostics and repair',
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
    "serviceType": "ECU/ECM/BCM Repairing",
    "category": "Automotive Electronics Repair"
  };

  return (
    <>
      <Helmet>
        <title>
          {language === 'hi' 
            ? 'ECU/ECM/BCM रिपेयरिंग - दिलबाग ऑटो इलेक्ट्रिक हिसार | ECU Repair Services'
            : 'ECU/ECM/BCM Repairing - Dilbag Auto Electric Hisar | Professional ECU Repair Services'
          }
        </title>
        <meta name="description" content={
          language === 'hi'
            ? 'हिसार में ECU/ECM/BCM रिपेयरिंग की सर्वोत्तम सेवाएं। कम्प्यूटर स्कैनिंग, डायग्नोस्टिक्स, रिपेयरिंग। फोन: 94662-46737'
            : 'Best ECU/ECM/BCM repair services in Hisar. Computer scanning, diagnostics, professional repair. Call: 94662-46737'
        } />
        <meta name="keywords" content={
          language === 'hi'
            ? 'ECU रिपेयरिंग, ECM रिपेयरिंग, BCM रिपेयरिंग, कार कम्प्यूटर रिपेयर, इलेक्ट्रॉनिक रिपेयर हिसार'
            : 'ECU repair, ECM repair, BCM repair, car computer repair, electronic repair hisar, automotive electronics'
        } />
        <meta name="author" content="Dilbag Verma" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content={language} />
        
        {/* Open Graph */}
        <meta property="og:title" content={
          language === 'hi' 
            ? 'ECU/ECM/BCM रिपेयरिंग - दिलबाग ऑटो इलेक्ट्रिक हिसार'
            : 'ECU/ECM/BCM Repairing - Dilbag Auto Electric Hisar'
        } />
        <meta property="og:description" content={
          language === 'hi'
            ? 'हिसार में ECU/ECM/BCM रिपेयरिंग की सर्वोत्तम सेवाएं।'
            : 'Best ECU/ECM/BCM repair services in Hisar.'
        } />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="http://localhost:3000/services/ecu-repairing" />
        <meta property="og:locale" content={language === 'hi' ? 'hi_IN' : 'en_US'} />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={
          language === 'hi' 
            ? 'ECU/ECM/BCM रिपेयरिंग - दिलबाग ऑटो इलेक्ट्रिक'
            : 'ECU/ECM/BCM Repairing - Dilbag Auto Electric'
        } />
        <meta name="twitter:description" content={
          language === 'hi'
            ? 'हिसार में ECU/ECM/BCM रिपेयरिंग की सर्वोत्तम सेवाएं'
            : 'Best ECU/ECM/BCM repair services in Hisar'
        } />
        
        {/* Canonical URL */}
        <link rel="canonical" href="http://localhost:3000/services/ecu-repairing" />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <div className="service-page">
        <div className="service-hero">
          <div className="container">
            <h1>
              {language === 'hi' ? 'ECU/ECM/BCM रिपेयरिंग' : 'ECU/ECM/BCM Repairing'}
            </h1>
            <p className="service-subtitle">
              {language === 'hi' 
                ? 'इलेक्ट्रॉनिक कंट्रोल यूनिट की मरम्मत'
                : 'Electronic Control Unit Repair Services'
              }
            </p>
          </div>
        </div>

        <div className="container">
          <div className="service-content">
            <div className="service-image-section">
              <img 
                src="/ECU ECM BCM Repairing.jpg" 
                alt={language === 'hi' ? 'ECU/ECM/BCM रिपेयरिंग' : 'ECU/ECM/BCM Repairing'} 
                className="main-service-image"
              />
            </div>

            <div className="service-details">
              <h2>
                {language === 'hi' 
                  ? 'ECU/ECM/BCM रिपेयरिंग के बारे में'
                  : 'About ECU/ECM/BCM Repairing'
                }
              </h2>
              
              <p>
                {language === 'hi' 
                  ? 'ECU (Engine Control Unit), ECM (Engine Control Module), और BCM (Body Control Module) आधुनिक कारों के दिमाग हैं। ये इलेक्ट्रॉनिक सिस्टम इंजन, फ्यूल इंजेक्शन, इग्निशन, और अन्य महत्वपूर्ण फंक्शंस को नियंत्रित करते हैं। हमारे विशेषज्ञ इन सिस्टम्स की डायग्नोस्टिक्स और रिपेयरिंग में 20+ साल का अनुभव रखते हैं।'
                  : 'ECU (Engine Control Unit), ECM (Engine Control Module), and BCM (Body Control Module) are the brains of modern vehicles. These electronic systems control engine performance, fuel injection, ignition, and other critical functions. Our specialists have 20+ years of experience in diagnosing and repairing these systems.'
                }
              </p>

              <h3>
                {language === 'hi' 
                  ? 'हमारी ECU/ECM/BCM सेवाएं'
                  : 'Our ECU/ECM/BCM Services'
                }
              </h3>

              <ul className="service-features">
                <li>
                  {language === 'hi' 
                    ? 'कम्प्यूटर एरर स्कैनिंग और डायग्नोस्टिक्स'
                    : 'Computer Error Scanning and Diagnostics'
                  }
                </li>
                <li>
                  {language === 'hi' 
                    ? 'ECU/ECM प्रोग्रामिंग और रीप्रोग्रामिंग'
                    : 'ECU/ECM Programming and Reprogramming'
                  }
                </li>
                <li>
                  {language === 'hi' 
                    ? 'फ्यूल इंजेक्शन सिस्टम रिपेयरिंग'
                    : 'Fuel Injection System Repair'
                  }
                </li>
                <li>
                  {language === 'hi' 
                    ? 'इग्निशन सिस्टम रिपेयरिंग'
                    : 'Ignition System Repair'
                  }
                </li>
                <li>
                  {language === 'hi' 
                    ? 'सेंसर कैलिब्रेशन और रिप्लेसमेंट'
                    : 'Sensor Calibration and Replacement'
                  }
                </li>
                <li>
                  {language === 'hi' 
                    ? 'BCM बॉडी कंट्रोल मॉड्यूल रिपेयरिंग'
                    : 'BCM Body Control Module Repair'
                  }
                </li>
                <li>
                  {language === 'hi' 
                    ? 'इलेक्ट्रॉनिक सिस्टम टेस्टिंग'
                    : 'Electronic System Testing'
                  }
                </li>
                <li>
                  {language === 'hi' 
                    ? 'ECU रिपेयरिंग और रीबिल्डिंग'
                    : 'ECU Repair and Rebuilding'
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
                  <div className="benefit-icon">💻</div>
                  <h4>
                    {language === 'hi' 
                      ? 'मॉडर्न स्कैनर'
                      : 'Modern Scanner'
                    }
                  </h4>
                  <p>
                    {language === 'hi' 
                      ? 'अत्याधुनिक डायग्नोस्टिक उपकरण'
                      : 'State-of-the-art diagnostic equipment'
                    }
                  </p>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">🔧</div>
                  <h4>
                    {language === 'hi' 
                      ? 'विशेषज्ञ तकनीशियन'
                      : 'Expert Technicians'
                    }
                  </h4>
                  <p>
                    {language === 'hi' 
                      ? 'ECU रिपेयर में विशेषज्ञता'
                      : 'Specialized in ECU repair'
                    }
                  </p>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">⚡</div>
                  <h4>
                    {language === 'hi' 
                      ? 'त्वरित डायग्नोस्टिक्स'
                      : 'Quick Diagnostics'
                    }
                  </h4>
                  <p>
                    {language === 'hi' 
                      ? 'समस्या का तुरंत पता लगाना'
                      : 'Instant problem identification'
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
                      ? 'सभी ECU कार्यों पर गारंटी'
                      : 'Warranty on all ECU work'
                    }
                  </p>
                </div>
              </div>

              <h3>
                {language === 'hi' 
                  ? 'ECU रिपेयरिंग के लक्षण'
                  : 'Signs You Need ECU Repair'
                }
              </h3>

              <ul className="service-features">
                <li>
                  {language === 'hi' 
                    ? 'चेक इंजन लाइट जलना'
                    : 'Check Engine Light On'
                  }
                </li>
                <li>
                  {language === 'hi' 
                    ? 'इंजन का सही से स्टार्ट न होना'
                    : 'Engine Not Starting Properly'
                  }
                </li>
                <li>
                  {language === 'hi' 
                    ? 'फ्यूल कंजम्प्शन में वृद्धि'
                    : 'Increased Fuel Consumption'
                  }
                </li>
                <li>
                  {language === 'hi' 
                    ? 'इंजन परफॉर्मेंस में कमी'
                    : 'Reduced Engine Performance'
                  }
                </li>
                <li>
                  {language === 'hi' 
                    ? 'अनियमित इडलिंग'
                    : 'Irregular Idling'
                  }
                </li>
              </ul>

              <div className="cta-section">
                <h3>
                  {language === 'hi' 
                    ? 'अभी संपर्क करें'
                    : 'Contact Us Now'
                  }
                </h3>
                <p>
                  {language === 'hi' 
                    ? 'अपनी कार की ECU/ECM/BCM रिपेयरिंग के लिए हमसे संपर्क करें'
                    : 'Contact us for your car\'s ECU/ECM/BCM repair needs'
                  }
                </p>
                <div className="cta-buttons">
                  <a href="tel:9466246737" className="cta-button call">
                    📞 {language === 'hi' ? 'कॉल करें' : 'Call Now'}
                  </a>
                  <a 
                    href={`https://wa.me/9466246737?text=${encodeURIComponent(
                      language === 'hi' 
                        ? 'नमस्ते! मुझे ECU/ECM/BCM रिपेयरिंग के लिए जानकारी चाहिए।'
                        : 'Hello! I need information about ECU/ECM/BCM repair services.'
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

export default ECURepairing;
