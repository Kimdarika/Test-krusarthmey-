import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown, Heart, Globe, Search } from 'lucide-react';
import { MainTab, SubTab, RouteState } from '../types';

interface HeaderProps {
  route: RouteState;
  setRoute: (route: RouteState) => void;
  language: 'en' | 'kh' | 'fr';
  setLanguage: (lang: 'en' | 'kh' | 'fr') => void;
}

export default function Header({ route, setRoute, language, setLanguage }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<MainTab | null>(null);

  const menuItems: {
    tab: MainTab;
    label: { en: string; kh: string; fr: string };
    dropdown?: { sub: SubTab; label: { en: string; kh: string; fr: string } }[];
  }[] = [
    {
      tab: 'who-we-are',
      label: { en: 'Who We Are', kh: 'អំពីយើង', fr: 'Qui Sommes-Nous' },
      dropdown: [
        { sub: 'presentation', label: { en: 'Presentation & Mission', kh: 'សេចក្តីណែនាំ និងបេសកកម្ម', fr: 'Présentation & Mission' } },
        { sub: 'history', label: { en: 'Our History & Milestones', kh: 'ប្រវត្តិរបស់យើង', fr: 'Notre Histoire & Étapes' } },
        { sub: 'awards', label: { en: 'Awards & Recognition', kh: 'ពានរង្វាន់ និងការទទួលស្គាល់', fr: 'Prix & Distinctions' } },
        { sub: 'partners', label: { en: 'Our Partners', kh: 'ដៃគូររបស់យើង', fr: 'Nos Partenaires' } },
        { sub: 'transparency', label: { en: 'Transparency & Governance', kh: 'តម្លាភាព និងអភិបាលកិច្ច', fr: 'Transparence & Gouvernance' } },
      ],
    },
    {
      tab: 'our-programs',
      label: { en: 'Our Programs', kh: 'កម្មវិធីរបស់យើង', fr: 'Nos Programmes' },
      dropdown: [
        { sub: 'child-welfare', label: { en: 'Child Welfare & Protection', kh: 'សុខុមាលភាព និងការការពារកុមារ', fr: 'Protection de l’Enfance' } },
        { sub: 'deaf-blind', label: { en: 'Education for Deaf or Blind', kh: 'ការអប់រំកុមារគរថ្លង់ និងពិការភ្នែក', fr: 'Éducation Sourds ou Aveugles' } },
        { sub: 'cultural', label: { en: 'Cultural & Artistic Development', kh: 'ការអភិវឌ្ឍវប្បធម៌ និងសិល្បៈ', fr: 'Développement Culturel & Artistique' } },
      ],
    },
    {
      tab: 'get-involved',
      label: { en: 'Get Involved', kh: 'ចូលរួមជាមួយយើង', fr: 'S’engager' },
      dropdown: [
        { sub: 'become-partner', label: { en: 'Become a Partner', kh: 'ក្លាយជាដៃគូ', fr: 'Devenir Partenaire' } },
        { sub: 'volunteer', label: { en: 'Volunteer with Us', kh: 'ស្ម័គ្រចិត្តជាមួយយើង', fr: 'Bénévolat' } },
        { sub: 'jobs', label: { en: 'Job Opportunities', kh: 'ឱកាសការងារ', fr: 'Opportunités d’Emploi' } },
        { sub: 'books', label: { en: 'Books for Sale', kh: 'សៀវភៅសម្រាប់លក់សប្បុរសធម៌', fr: 'Livres en Vente' } },
      ],
    },
    {
      tab: 'news',
      label: { en: 'News & Media', kh: 'ព័ត៌មាន និងព្រឹត្តិការណ៍', fr: 'Actualités' },
    },
    {
      tab: 'resources',
      label: { en: 'Resources', kh: 'ឯកសារយោង', fr: 'Ressources' },
      dropdown: [
        { sub: 'reports', label: { en: 'Annual Reports', kh: 'របាយការណ៍ប្រចាំឆ្នាំ', fr: 'Rapports Annuels' } },
        { sub: 'media', label: { en: 'Media Gallery', kh: 'បណ្តុំរូបភាព និងវីដេអូ', fr: 'Médiathèque' } },
        { sub: 'words-pictures', label: { en: 'Words & Pictures App', kh: 'កម្មវិធីពាក្យ និងរូបភាព', fr: 'Application Mots & Images' } },
      ],
    },
    {
      tab: 'contact',
      label: { en: 'Contact Us', kh: 'ទាក់ទងមកយើង', fr: 'Contact' },
      dropdown: [
        { sub: 'cambodia', label: { en: 'Cambodia (HQ)', kh: 'កម្ពុជា (ទីស្នាក់ការកណ្តាល)', fr: 'Cambodge (Siège)' } },
        { sub: 'france', label: { en: 'France Office', kh: 'ការិយាល័យប្រទេសបារាំង', fr: 'Bureau France' } },
        { sub: 'singapore', label: { en: 'Singapore Office', kh: 'ការិយាល័យប្រទេសសិង្ហបុរី', fr: 'Bureau Singapour' } },
        { sub: 'switzerland', label: { en: 'Switzerland Office', kh: 'ការិយាល័យប្រទេសស្វីស', fr: 'Bureau Suisse' } },
      ],
    },
  ];

  const handleNavClick = (main: MainTab, sub: SubTab = 'none') => {
    setRoute({ mainTab: main, subTab: sub });
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

  const currentLangLabel = (labels: { en: string; kh: string; fr: string }) => {
    return labels[language] || labels['en'];
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-brand-olive/10 shadow-sm transition-all duration-300" id="main-header">
      <div className="w-full px-4 sm:px-6 lg:px-10">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section - Updated with image */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group" 
            onClick={() => handleNavClick('home')}
            id="header-logo-container"
          >
            <div className="h-14 w-auto flex items-center">
              <img 
                src="https://krousar-thmey.org/wp-content/uploads/2017/07/logo-kt-horizontal-downsize.png"
                alt="Krousar Thmey Logo" 
                className="h-full w-auto object-contain filter group-hover:brightness-105 transition-all duration-300"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1" id="desktop-nav-menu">
            {menuItems.map((item) => {
              const isSelected = route.mainTab === item.tab;
              const hasDropdown = !!item.dropdown;

              return (
                <div 
                  key={item.tab}
                  className="relative py-2"
                  onMouseEnter={() => hasDropdown && setActiveDropdown(item.tab)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    onClick={() => !hasDropdown && handleNavClick(item.tab)}
                    className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                      isSelected 
                        ? 'text-brand-olive bg-brand-olive-light/40 font-semibold' 
                        : 'text-gray-700 hover:text-brand-olive hover:bg-gray-50'
                    }`}
                  >
                    {currentLangLabel(item.label)}
                    {hasDropdown && (
                      <ChevronDown className={`ml-1.5 w-4 h-4 transition-transform duration-200 ${activeDropdown === item.tab ? 'rotate-180 text-brand-olive' : 'text-gray-400'}`} />
                    )}
                  </button>

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {hasDropdown && activeDropdown === item.tab && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-0 mt-1 w-64 bg-white border border-brand-olive-light rounded-xl shadow-xl py-2 z-50 origin-top-left"
                      >
                        {item.dropdown?.map((subItem) => {
                          const isSubSelected = route.mainTab === item.tab && route.subTab === subItem.sub;
                          return (
                            <button
                              key={subItem.sub}
                              onClick={() => handleNavClick(item.tab, subItem.sub)}
                              className={`w-full text-left px-4 py-2.5 text-xs transition-colors duration-150 cursor-pointer flex items-center justify-between ${
                                isSubSelected
                                  ? 'bg-brand-olive/10 text-brand-olive font-semibold'
                                  : 'text-gray-600 hover:bg-brand-olive-light/30 hover:text-brand-olive'
                              }`}
                            >
                              <span>{currentLangLabel(subItem.label)}</span>
                              {isSubSelected && <div className="w-1.5 h-1.5 rounded-full bg-brand-olive" />}
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Right Section: Language and Call-to-action */}
          <div className="hidden lg:flex items-center space-x-4" id="header-actions">
            
            {/* Language Switcher */}
            <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl p-1 text-xs">
              {(['en', 'kh', 'fr'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-2.5 py-1.5 rounded-lg font-bold transition-all duration-150 cursor-pointer ${
                    language === lang
                      ? 'bg-brand-olive text-white shadow-sm'
                      : 'text-gray-500 hover:text-brand-charcoal'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Donate CTA */}
            <button
              onClick={() => handleNavClick('donate')}
              className="flex items-center space-x-2 bg-brand-ochre hover:bg-brand-ochre/90 text-white font-bold text-sm px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
              id="desktop-donate-button"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>
                {language === 'kh' ? 'ឧបត្ថម្ភឥឡូវនេះ' : language === 'fr' ? 'Faire un Don' : 'Donate Now'}
              </span>
            </button>
          </div>

          {/* Mobile Menu Action Row */}
          <div className="flex lg:hidden items-center space-x-3" id="mobile-actions">
            <button
              onClick={() => handleNavClick('donate')}
              className="flex items-center justify-center p-2.5 rounded-xl bg-brand-ochre text-white shadow-md cursor-pointer"
            >
              <Heart className="w-5 h-5 fill-white" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-gray-50 border border-gray-100 text-brand-charcoal hover:bg-gray-100 cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-gray-100 bg-white overflow-hidden max-h-[calc(100vh-80px)] overflow-y-auto"
            id="mobile-nav-drawer"
          >
            <div className="px-4 py-6 space-y-4">
              
              {/* Mobile Language Switcher */}
              <div className="flex justify-between items-center bg-gray-50 p-3 rounded-xl">
                <span className="text-xs font-bold text-gray-500 flex items-center">
                  <Globe className="w-4 h-4 mr-1.5 text-gray-400" />
                  Language / ភាសា
                </span>
                <div className="flex space-x-1">
                  {(['en', 'kh', 'fr'] as const).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        language === lang
                          ? 'bg-brand-olive text-white'
                          : 'text-gray-500 hover:text-brand-charcoal'
                      }`}
                    >
                      {lang.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Menu Tree */}
              <div className="space-y-3">
                {menuItems.map((item) => {
                  const hasDropdown = !!item.dropdown;
                  const isMainSelected = route.mainTab === item.tab;

                  return (
                    <div key={item.tab} className="bg-gray-50/50 rounded-xl p-3 border border-gray-100">
                      <button
                        onClick={() => !hasDropdown && handleNavClick(item.tab)}
                        className={`w-full flex justify-between items-center font-semibold text-sm py-1.5 cursor-pointer ${
                          isMainSelected ? 'text-brand-olive' : 'text-gray-800'
                        }`}
                      >
                        <span>{currentLangLabel(item.label)}</span>
                        {hasDropdown && <ChevronDown className="w-4 h-4 text-gray-400" />}
                      </button>

                      {hasDropdown && (
                        <div className="mt-2.5 pl-3 border-l-2 border-brand-olive-light space-y-2">
                          {item.dropdown?.map((subItem) => {
                            const isSubSelected = route.mainTab === item.tab && route.subTab === subItem.sub;
                            return (
                              <button
                                key={subItem.sub}
                                onClick={() => handleNavClick(item.tab, subItem.sub)}
                                className={`w-full text-left py-1.5 text-xs block transition-all cursor-pointer ${
                                  isSubSelected
                                    ? 'text-brand-olive font-bold'
                                    : 'text-gray-500 hover:text-brand-charcoal'
                                }`}
                              >
                                {currentLangLabel(subItem.label)}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}