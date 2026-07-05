import { Heart, Mail, Phone, MapPin } from 'lucide-react';
import { MainTab, SubTab, RouteState } from '../types';

interface FooterProps {
  language: 'en' | 'kh' | 'fr';
  setRoute: (route: RouteState) => void;
}

export default function Footer({ language, setRoute }: FooterProps) {
  const handleNavClick = (main: MainTab, sub: SubTab = 'none') => {
    setRoute({ mainTab: main, subTab: sub });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const labels = {
    tagline: {
      en: 'Supporting deaf or blind children, child welfare, and cultural preservation in Cambodia since 1991.',
      kh: 'គាំទ្រកុមារគរថ្លង់ និងពិការភ្នែក សុខុមាលភាពកុមារ និងការអភិរក្សវប្បធម៌នៅកម្ពុជា ចាប់តាំងពីឆ្នាំ១៩៩១។',
      fr: 'Soutenir les enfants sourds ou aveugles, la protection de l’enfance et la culture au Cambodge depuis 1991.'
    },
    quickLinks: { en: 'Quick Links', kh: 'តំណភ្ជាប់រហ័ស', fr: 'Liens Rapides' },
    programs: { en: 'Our Programs', kh: 'កម្មវិធីរបស់យើង', fr: 'Nos Programmes' },
    contact: { en: 'Contact Branches', kh: 'សាខាទំនាក់ទំនង', fr: 'Bureaux de Contact' },
    missionTitle: { en: 'Our Mission', kh: 'បេសកកម្មរបស់យើង', fr: 'Notre Mission' }
  };

  const getLabel = (key: keyof typeof labels) => labels[key][language] || labels[key]['en'];

  return (
    <footer className="bg-brand-charcoal text-gray-300 border-t border-brand-olive/20" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Column 1: Brand & Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleNavClick('home')}>
              <div className="w-10 h-10 bg-brand-olive rounded-lg flex items-center justify-center text-white font-serif font-extrabold text-xl">
                KT
              </div>
              <span className="font-serif font-bold text-lg text-white">Krousar Thmey</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed font-sans">
              {getLabel('tagline')}
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center text-xs text-brand-ochre bg-brand-ochre/10 border border-brand-ochre/20 px-3 py-1 rounded-full font-mono font-bold uppercase tracking-wider">
                Baker Tilly Audited
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-serif font-semibold text-sm tracking-wide uppercase mb-5 border-b border-gray-800 pb-2">
              {getLabel('quickLinks')}
            </h3>
            <ul className="space-y-3 text-xs font-medium">
              <li>
                <button onClick={() => handleNavClick('who-we-are', 'presentation')} className="hover:text-brand-olive hover:underline transition-colors cursor-pointer text-left">
                  {language === 'kh' ? 'សេចក្តីណែនាំ និងបេសកកម្ម' : language === 'fr' ? 'Présentation de l’ONG' : 'Presentation & Mission'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('who-we-are', 'history')} className="hover:text-brand-olive hover:underline transition-colors cursor-pointer text-left">
                  {language === 'kh' ? 'ប្រវត្តិរបស់អង្គការ' : language === 'fr' ? 'Notre Histoire' : 'Our History & Milestones'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('who-we-are', 'awards')} className="hover:text-brand-olive hover:underline transition-colors cursor-pointer text-left">
                  {language === 'kh' ? 'ពានរង្វាន់ជាតិ និងអន្តរជាតិ' : language === 'fr' ? 'Prix & Distinctions' : 'Awards & Honors'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('who-we-are', 'transparency')} className="hover:text-brand-olive hover:underline transition-colors cursor-pointer text-left">
                  {language === 'kh' ? 'តម្លាភាពហិរញ្ញវត្ថុ' : language === 'fr' ? 'Transparence & Comptes' : 'Transparency & Governance'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('news')} className="hover:text-brand-olive hover:underline transition-colors cursor-pointer text-left">
                  {language === 'kh' ? 'ព័ត៌មាន និងការអាប់ដេត' : language === 'fr' ? 'Presse & Événements' : 'News & Announcements'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('resources', 'words-pictures')} className="hover:text-brand-olive hover:underline transition-colors cursor-pointer text-left text-brand-gold">
                  {language === 'kh' ? 'កម្មវិធី Words & Pictures' : language === 'fr' ? 'App Mots & Images' : 'Words & Pictures App'}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Programs */}
          <div>
            <h3 className="text-white font-serif font-semibold text-sm tracking-wide uppercase mb-5 border-b border-gray-800 pb-2">
              {getLabel('programs')}
            </h3>
            <ul className="space-y-3 text-xs font-medium">
              <li>
                <button onClick={() => handleNavClick('our-programs', 'child-welfare')} className="hover:text-brand-olive hover:underline transition-colors cursor-pointer text-left">
                  {language === 'kh' ? 'សុខុមាលភាពកុមារ' : language === 'fr' ? 'Protection de l’Enfance' : 'Child Welfare & Protection'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('our-programs', 'deaf-blind')} className="hover:text-brand-olive hover:underline transition-colors cursor-pointer text-left">
                  {language === 'kh' ? 'ការអប់រំកុមារគរថ្លង់/ពិការភ្នែក' : language === 'fr' ? 'Scolarité Sourds / Aveugles' : 'Education for Deaf or Blind'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('our-programs', 'cultural')} className="hover:text-brand-olive hover:underline transition-colors cursor-pointer text-left">
                  {language === 'kh' ? 'ការអភិវឌ្ឍវប្បធម៌ និងសិល្បៈ' : language === 'fr' ? 'Art & Traditions' : 'Cultural & Artistic Development'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('get-involved', 'become-partner')} className="hover:text-brand-olive hover:underline transition-colors cursor-pointer text-left text-brand-ochre font-semibold">
                  {language === 'kh' ? 'ក្លាយជាដៃគូសហការ' : language === 'fr' ? 'Devenir Partenaire' : 'Become a Corporate Partner'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('get-involved', 'volunteer')} className="hover:text-brand-olive hover:underline transition-colors cursor-pointer text-left">
                  {language === 'kh' ? 'ឱកាសចុះស្ម័គ្រចិត្ត' : language === 'fr' ? 'Opportunités de Bénévolat' : 'Volunteer Opportunities'}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('get-involved', 'books')} className="hover:text-brand-olive hover:underline transition-colors cursor-pointer text-left">
                  {language === 'kh' ? 'សៀវភៅសម្រាប់លក់' : language === 'fr' ? 'Boutique Solidaire' : 'Books for Charity'}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Branches */}
          <div>
            <h3 className="text-white font-serif font-semibold text-sm tracking-wide uppercase mb-5 border-b border-gray-800 pb-2">
              {getLabel('contact')}
            </h3>
            <ul className="space-y-4 text-xs font-medium">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-brand-olive shrink-0 mt-0.5" />
                <button onClick={() => handleNavClick('contact', 'cambodia')} className="hover:text-white hover:underline transition-colors cursor-pointer text-left">
                  <span className="font-bold text-gray-200 block">Cambodia HQ</span>
                  <span className="text-[11px] text-gray-400">Khan Sen Sok, Phnom Penh</span>
                </button>
              </li>
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-brand-olive shrink-0 mt-0.5" />
                <button onClick={() => handleNavClick('contact', 'france')} className="hover:text-white hover:underline transition-colors cursor-pointer text-left">
                  <span className="font-bold text-gray-200 block">France Branch</span>
                  <span className="text-[11px] text-gray-400">Glacière, Paris 13e</span>
                </button>
              </li>
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-brand-olive shrink-0 mt-0.5" />
                <button onClick={() => handleNavClick('contact', 'switzerland')} className="hover:text-white hover:underline transition-colors cursor-pointer text-left">
                  <span className="font-bold text-gray-200 block">Switzerland Branch</span>
                  <span className="text-[11px] text-gray-400">Rue de la Faucille, Genève</span>
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-sans">
          <p>© {new Date().getFullYear()} Krousar Thmey Organization. All rights reserved.</p>
          <p className="mt-2 md:mt-0 flex items-center space-x-1.5">
            <span>Made with care for Cambodian children</span>
            <Heart className="w-3.5 h-3.5 text-brand-ochre fill-brand-ochre" />
          </p>
        </div>

      </div>
    </footer>
  );
}
