import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'hi' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  getLanguageToggleText: () => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation data
const translations = {
  hi: {
    // Header
    'header.title': 'दिलबाग ऑटो इलेक्ट्रिक',
    'header.subtitle': 'हिसार का सबसे भरोसेमंद ऑटो इलेक्ट्रिक शॉप',
    'header.phone': '94662-46737',
    'header.address': 'दुकान नं. 131, पुरानी ऑटो मार्केट, हिसार',
    
    // Hero Section
    'hero.title': 'आपकी कार की हर समस्या का समाधान',
    'hero.note': 'नोट: हमारे यहाँ पर कम्प्यूटर एरर स्कैनर से गाड़ी चेक की जाती है',
    'hero.callButton': '📞 अभी कॉल करें',
    'hero.whatsappButton': '💬 WhatsApp पर संपर्क करें',
    
    // Services Section
    'services.title': 'हमारी सेवाएं',
    'services.subtitle': 'हम यहाँ हर तरह के सेल्फ, अल्टेनेटर, इलेक्ट्रिक, पावर स्टीयरिंग का काम सलीकेदार किया जाता है',
    'services.allServices': 'सभी सेवाएं',
    'services.self': 'सेल्फ',
    'services.electric': 'इलेक्ट्रिक',
    'services.computerScanning': 'कम्प्यूटर स्कैनिंग',
    
    // Service Names
    'service.self.name': 'सेल्फ रिपेयरिंग',
    'service.self.description': 'हर तरह के सेल्फ का काम सलीकेदार तरीके से',
    'service.alternator.name': 'अल्टेनेटर रिपेयरिंग',
    'service.alternator.description': 'अल्टेनेटर की सभी समस्याओं का समाधान',
    'service.electric.name': 'इलेक्ट्रिक रिपेयरिंग',
    'service.electric.description': 'कार की इलेक्ट्रिकल सिस्टम की मरम्मत',
    'service.powerSteering.name': 'पावर स्टीयरिंग',
    'service.powerSteering.description': 'पावर स्टीयरिंग सिस्टम की सर्विसिंग',
    'service.computerScanning.name': 'कम्प्यूटर एरर स्कैनिंग',
    'service.computerScanning.description': 'मॉडर्न स्कैनर से गाड़ी की जांच',
    'service.ecuRepair.name': 'ECU/ECM/BCM रिपेयरिंग',
    'service.ecuRepair.description': 'इलेक्ट्रॉनिक कंट्रोल यूनिट की मरम्मत',
    'service.absEps.name': 'ABS & EPS रिपेयरिंग',
    'service.absEps.description': 'ABS और EPS सिस्टम की सर्विसिंग',
    'service.driverRepair.name': 'ड्राइवर रिपेयरिंग',
    'service.driverRepair.description': 'ड्राइवर सिस्टम की पूरी सर्विसिंग',
    
    // Brands Section
    'brands.title': 'हम इन ब्रांड्स पर काम करते हैं',
    
    // Features Section
    'features.title': 'हमारी विशेषताएं',
    'features.experiencedMechanic.title': 'अनुभवी मैकेनिक',
    'features.experiencedMechanic.description': '20+ साल का अनुभव',
    'features.modernScanner.title': 'मॉडर्न स्कैनर',
    'features.modernScanner.description': 'कम्प्यूटर एरर स्कैनिंग',
    'features.quickService.title': 'त्वरित सेवा',
    'features.quickService.description': 'समय पर काम पूरा',
    'features.reasonablePrice.title': 'उचित मूल्य',
    'features.reasonablePrice.description': 'मार्केट से कम दाम',
    
    // Contact Section
    'contact.title': 'संपर्क करें',
    'contact.phone.title': '📞 फोन नंबर',
    'contact.phone.button': 'कॉल करें',
    'contact.address.title': '📍 पता',
    'contact.address.text': 'दुकान नं. 131, पुरानी ऑटो मार्केट, हिसार, हरियाणा',
    'contact.address.button': 'लोकेशन देखें',
    'contact.whatsapp.title': '💬 WhatsApp',
    'contact.whatsapp.description': 'WhatsApp पर तुरंत संपर्क करें',
    'contact.whatsapp.button': 'WhatsApp पर मैसेज करें',
    
    // Footer
    'footer.services': 'सेवाएं',
    'footer.services.self': 'सेल्फ रिपेयरिंग',
    'footer.services.alternator': 'अल्टेनेटर रिपेयरिंग',
    'footer.services.electric': 'इलेक्ट्रिक रिपेयरिंग',
    'footer.services.computerScanning': 'कम्प्यूटर स्कैनिंग',
    'footer.contact': 'संपर्क',
    'footer.workingHours': '🕒 सुबह 8 बजे - शाम 8 बजे',
    'footer.sundayOpen': '🔄 रविवार भी खुला',
    'footer.copyright': '© 2024 दिलबाग ऑटो इलेक्ट्रिक. सर्वाधिकार सुरक्षित.',
    
    // Language Switcher
    'language.hindi': 'हिंदी',
    'language.english': 'English',
    'language.switch': 'भाषा बदलें',
    'language.current': 'अभी हिंदी में',
    'language.switchTo': 'English में बदलें'
  },
  en: {
    // Header
    'header.title': 'Dilbag Auto Electric',
    'header.subtitle': 'Hisar\'s Most Trusted Auto Electric Shop',
    'header.phone': '94662-46737',
    'header.address': 'Shop No. 131, Old Auto Market, Hisar',
    
    // Hero Section
    'hero.title': 'Solution to Every Problem of Your Car',
    'hero.note': 'Note: Here, vehicles are checked with a computer error scanner',
    'hero.callButton': '📞 Call Now',
    'hero.whatsappButton': '💬 Contact on WhatsApp',
    
    // Services Section
    'services.title': 'Our Services',
    'services.subtitle': 'Here, all types of self, alternator, electric, power steering work are done neatly',
    'services.allServices': 'All Services',
    'services.self': 'Self',
    'services.electric': 'Electric',
    'services.computerScanning': 'Computer Scanning',
    
    // Service Names
    'service.self.name': 'Self Repairing',
    'service.self.description': 'All types of self work done neatly',
    'service.alternator.name': 'Alternator Repairing',
    'service.alternator.description': 'Solution to all alternator problems',
    'service.electric.name': 'Electric Repairing',
    'service.electric.description': 'Car electrical system repair',
    'service.powerSteering.name': 'Power Steering',
    'service.powerSteering.description': 'Power steering system servicing',
    'service.computerScanning.name': 'Computer Error Scanning',
    'service.computerScanning.description': 'Vehicle inspection with modern scanner',
    'service.ecuRepair.name': 'ECU/ECM/BCM Repairing',
    'service.ecuRepair.description': 'Electronic control unit repair',
    'service.absEps.name': 'ABS & EPS Repairing',
    'service.absEps.description': 'ABS and EPS system servicing',
    'service.driverRepair.name': 'Driver Repairing',
    'service.driverRepair.description': 'Complete driver system servicing',
    
    // Brands Section
    'brands.title': 'We Work on These Brands',
    
    // Features Section
    'features.title': 'Our Features',
    'features.experiencedMechanic.title': 'Experienced Mechanic',
    'features.experiencedMechanic.description': '20+ years of experience',
    'features.modernScanner.title': 'Modern Scanner',
    'features.modernScanner.description': 'Computer error scanning',
    'features.quickService.title': 'Quick Service',
    'features.quickService.description': 'Work completed on time',
    'features.reasonablePrice.title': 'Reasonable Price',
    'features.reasonablePrice.description': 'Less than market price',
    
    // Contact Section
    'contact.title': 'Contact Us',
    'contact.phone.title': '📞 Phone Number',
    'contact.phone.button': 'Call Now',
    'contact.address.title': '📍 Address',
    'contact.address.text': 'Shop No. 131, Old Auto Market, Hisar, Haryana',
    'contact.address.button': 'View Location',
    'contact.whatsapp.title': '💬 WhatsApp',
    'contact.whatsapp.description': 'Contact instantly on WhatsApp',
    'contact.whatsapp.button': 'Send Message on WhatsApp',
    
    // Footer
    'footer.services': 'Services',
    'footer.services.self': 'Self Repairing',
    'footer.services.alternator': 'Alternator Repairing',
    'footer.services.electric': 'Electric Repairing',
    'footer.services.computerScanning': 'Computer Scanning',
    'footer.contact': 'Contact',
    'footer.workingHours': '🕒 8:00 AM - 8:00 PM',
    'footer.sundayOpen': '🔄 Open on Sunday too',
    'footer.copyright': '© 2024 Dilbag Auto Electric. All rights reserved.',
    
    // Language Switcher
    'language.hindi': 'हिंदी',
    'language.english': 'English',
    'language.switch': 'Switch Language',
    'language.current': 'Now in English',
    'language.switchTo': 'Switch to हिंदी'
  }
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  const getLanguageToggleText = (): string => {
    if (language === 'hi') {
      return 'अभी हिंदी में | Switch to English';
    } else {
      return 'Now in English | हिंदी में बदलें';
    }
  };

  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    // Update HTML lang attribute
    document.documentElement.lang = newLang;
    // Store preference in localStorage
    localStorage.setItem('preferredLanguage', newLang);
  };

  // Initialize language from localStorage on mount
  React.useEffect(() => {
    const savedLanguage = localStorage.getItem('preferredLanguage') as Language;
    if (savedLanguage && (savedLanguage === 'hi' || savedLanguage === 'en')) {
      setLanguage(savedLanguage);
      document.documentElement.lang = savedLanguage;
    } else {
      // Set default to English if no saved preference
      setLanguage('en');
      document.documentElement.lang = 'en';
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ 
      language, 
      setLanguage: handleLanguageChange, 
      t,
      getLanguageToggleText
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
