/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { RouteState, MainTab, SubTab } from './types';
import Header from './components/Header';
import Footer from './components/Footer';

// Page Imports
import HomePage from './components/Pages/HomePage';
import WhoWeAre from './components/Pages/WhoWeAre';
import OurPrograms from './components/Pages/OurPrograms';
import GetInvolved from './components/Pages/GetInvolved';
import NewsPage from './components/Pages/NewsPage';
import ResourcesPage from './components/Pages/ResourcesPage';
import ContactPage from './components/Pages/ContactPage';
import DonatePage from './components/Pages/DonatePage';

export default function App() {
  const [route, setRoute] = useState<RouteState>({
    mainTab: 'home',
    subTab: 'none'
  });

  const [language, setLanguage] = useState<'en' | 'kh' | 'fr'>('en');

  // Automatically scroll to top on routing changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [route]);

  // Render the appropriate main section page dynamically
  const renderActivePage = () => {
    switch (route.mainTab) {
      case 'home':
        return <HomePage language={language} setRoute={setRoute} />;
      
      case 'who-we-are':
        return (
          <WhoWeAre 
            subTab={route.subTab === 'none' ? 'presentation' : route.subTab} 
            language={language} 
          />
        );
      
      case 'our-programs':
        return (
          <OurPrograms 
            subTab={route.subTab === 'none' ? 'deaf-blind' : route.subTab} 
            language={language} 
          />
        );
      
      case 'get-involved':
        return (
          <GetInvolved 
            subTab={route.subTab === 'none' ? 'become-partner' : route.subTab} 
            language={language} 
          />
        );
      
      case 'news':
        return <NewsPage language={language} />;
      
      case 'resources':
        return (
          <ResourcesPage 
            subTab={route.subTab === 'none' ? 'reports' : route.subTab} 
            language={language} 
          />
        );
      
      case 'contact':
        return (
          <ContactPage 
            subTab={route.subTab === 'none' ? 'cambodia' : route.subTab} 
            language={language} 
          />
        );

      case 'donate':
        return <DonatePage language={language} />;

      default:
        return <HomePage language={language} setRoute={setRoute} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-brand-cream text-brand-charcoal selection:bg-brand-olive-light selection:text-brand-charcoal" id="app-root-container">
      {/* Sticky Top-Navbar and dropdowns */}
      <Header 
        route={route} 
        setRoute={setRoute} 
        language={language} 
        setLanguage={setLanguage} 
      />

      {/* Main Page Slot */}
      <main className="flex-grow" id="app-main-content-slot">
        {renderActivePage()}
      </main>

      {/* Structured Footer */}
      <Footer 
        language={language} 
        setRoute={setRoute} 
      />
    </div>
  );
}
