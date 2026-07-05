import { motion } from 'motion/react';
import { Heart, Award, ArrowRight, ShieldCheck, Users, Sparkles, BookOpen } from 'lucide-react';
import { MainTab, SubTab, RouteState } from '../../types';
import { presentationData, newsArticles } from '../../data';

interface HomePageProps {
  language: 'en' | 'kh' | 'fr';
  setRoute: (route: RouteState) => void;
}

export default function HomePage({ language, setRoute }: HomePageProps) {
  const handleNavClick = (main: MainTab, sub: SubTab = 'none') => {
    setRoute({ mainTab: main, subTab: sub });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const labels = {
    heroTitle: {
      en: 'Building Futures Where Every Child belongs.',
      kh: 'កសាងអនាគតកុមារគ្រប់រូប ឲ្យមានឱកាសស្មើគ្នា។',
      fr: 'Bâtir un avenir où chaque enfant trouve sa place.'
    },
    heroSubtitle: {
      en: 'Cambodia’s pioneer NGO supporting deaf or blind education, family protection, and traditional cultural development.',
      kh: 'អង្គការឈានមុខគេនៅកម្ពុជា ផ្ដល់ការអប់រំកុមារគរថ្លង់/ពិការភ្នែក ការពារកុមារ និងអភិរក្សសិល្បៈវប្បធម៌។',
      fr: 'Pionnier au Cambodge pour la scolarisation des sourds et aveugles, la réintégration familiale et la renaissance culturelle.'
    },
    ctaDonate: { en: 'Support Our Mission', kh: 'ចូលរួមឧបត្ថម្ភ', fr: 'Soutenir notre action' },
    ctaAbout: { en: 'Discover Who We Are', kh: 'ស្វែងយល់អំពីយើង', fr: 'Découvrir notre histoire' },
    programTitle: { en: 'Our Three Core Pillars', kh: 'សសរស្ដម្ភស្នូលទាំងបីរបស់យើង', fr: 'Nos Trois Piliers Fondamentaux' },
    programSubtitle: {
      en: 'Tailored programs designed to provide complete, integrated care and specialized empowerment.',
      kh: 'កម្មវិធីដែលត្រូវបានរចនាឡើង ដើម្បីផ្ដល់ការថែទាំពេញលេញ និងការផ្តល់អំណាចឯកទេស។',
      fr: 'Des programmes sur mesure conçus pour offrir une prise en charge globale et inclusive.'
    },
    founderQuote: {
      en: '“We didn’t just create schools; we created families. Our goal was never to stay forever, but to build a system so strong that the state could adopt it.”',
      kh: '“យើងមិនត្រឹមតែបង្កើតសាលារៀនទេ យើងបង្កើតគ្រួសារមួយ។ គោលដៅរបស់យើងមិនមែននៅទីនេះរហូតនោះទេ ប៉ុន្តែគឺដើម្បីកសាងប្រព័ន្ធមួយឲ្យរឹងមាំរហូតដល់រដ្ឋអាចទទួលយកបាន។”',
      fr: '« Nous n’avons pas seulement créé des écoles, nous avons créé des familles. Notre but n’a jamais été de rester éternellement, mais de bâtir un système si solide que l’État puisse l’intégrer. »'
    }
  };

  const getLabel = (key: keyof typeof labels) => labels[key][language] || labels[key]['en'];

  const programsOverview = [
    {
      tab: 'our-programs' as MainTab,
      sub: 'deaf-blind' as SubTab,
      title: { en: 'Education for Deaf or Blind', kh: 'ការអប់រំកុមារគរថ្លង់ និងពិការភ្នែក', fr: 'Éducation Sourds & Aveugles' },
      description: {
        en: 'Creating Khmer Braille, standardizing Cambodian Sign Language, and integrating special schools into the national system.',
        kh: 'បង្កើតអក្សរស្ទាបខ្មែរ ធ្វើស្ដង់ដារភាសាសញ្ញាកម្ពុជា និងបញ្ចូលសាលាពិសេសទៅក្នុងប្រព័ន្ធអប់រំជាតិ។',
        fr: 'Création du braille khmer, normalisation de la langue des signes cambodgienne et intégration des écoles spécialisées dans le réseau public.'
      },
      icon: BookOpen,
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=600',
      tag: { en: 'Pioneering', kh: 'ឈានមុខគេ', fr: 'Pionnier' }
    },
    {
      tab: 'our-programs' as MainTab,
      sub: 'child-welfare' as SubTab,
      title: { en: 'Child Welfare & Protection', kh: 'សុខុមាលភាព និងការការពារកុមារ', fr: 'Protection de l’Enfance' },
      description: {
        en: 'Ensuring street-children security, operating family group homes, and facilitating biological family reintegration.',
        kh: 'ធានាសុវត្ថិភាពកុមារតាមចិញ្ចើមផ្លូវ ដំណើរការផ្ទះក្រុមគ្រួសារ និងសម្របសម្រួលការធ្វើសមាហរណកម្មគ្រួសារឡើងវិញ។',
        fr: 'Sécurité des enfants des rues, foyers familiaux d’accueil et réintégration au sein de la famille d’origine.'
      },
      icon: Users,
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=600',
      tag: { en: 'Protection', kh: 'ការការពារ', fr: 'Protection' }
    },
    {
      tab: 'our-programs' as MainTab,
      sub: 'cultural' as SubTab,
      title: { en: 'Cultural & Artistic Development', kh: 'ការអភិវឌ្ឍវប្បធម៌ និងសិល្បៈ', fr: 'Développement Culturel' },
      description: {
        en: 'Teaching traditional Khmer music, classical dance, shadow puppetry, and plastic crafts to sensory-impaired youngsters.',
        kh: 'បង្រៀនតន្ត្រីបុរាណខ្មែរ របាំបុរាណ ល្ខោនស្រមោល និងសិល្បៈសូនរូប ដល់យុវជនដែលមានបញ្ហា حواس។',
        fr: 'Enseignement de la musique traditionnelle, de la danse classique, du théâtre d’ombres et des arts plastiques.'
      },
      icon: Sparkles,
      image: 'https://images.unsplash.com/photo-1508962914676-134849a727f0?q=80&w=600',
      tag: { en: 'Identity', kh: 'អត្តសញ្ញាណ', fr: 'Identité' }
    }
  ];

  return (
    <div id="home-page-container">
      
      {/* 1. Hero / Splash Section */}
      <section className="relative min-h-[38rem] lg:min-h-[44rem] flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 bg-brand-charcoal overflow-hidden" id="home-hero">
        {/* Visual background image with soft cinematic overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1400" 
            alt="Cambodian Child Smilling" 
            className="w-full h-full object-cover opacity-35 filter scale-105 transform hover:scale-100 transition-transform duration-[10s]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal via-brand-charcoal/90 to-brand-charcoal/50" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 bg-brand-olive/20 border border-brand-olive/30 px-4 py-2 rounded-full mb-6"
          >
            <Award className="w-4 h-4 text-brand-gold animate-pulse" />
            <span className="text-[11px] font-mono font-extrabold uppercase tracking-widest text-brand-gold">
              {language === 'kh' ? 'ពានរង្វាន់យូណេស្កូ និងស្ដេចស៊ុយអែត' : language === 'fr' ? 'Lauréat UNESCO & Prix des Enfants du Monde' : 'UNESCO & World’s Children’s Prize Laureate'}
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight mb-6 max-w-4xl mx-auto"
          >
            {getLabel('heroTitle')}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg lg:text-xl text-gray-300 font-light leading-relaxed max-w-3xl mx-auto mb-10"
          >
            {getLabel('heroSubtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4"
          >
            <button
              onClick={() => handleNavClick('donate')}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-brand-ochre hover:bg-brand-ochre/90 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer"
            >
              <Heart className="w-5 h-5 fill-white" />
              <span>{getLabel('ctaDonate')}</span>
            </button>
            <button
              onClick={() => handleNavClick('who-we-are', 'presentation')}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold px-8 py-4 rounded-xl hover:text-brand-gold transition-all cursor-pointer"
            >
              <span>{getLabel('ctaAbout')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
        
        {/* Visual anchor angle */}
        <div className="absolute bottom-0 left-0 right-0 h-10 bg-brand-cream" style={{ clipPath: 'polygon(0 100%, 100% 100%, 0 0)' }} />
      </section>

      {/* 2. Real-Time Impact Metric Indicators */}
      <section className="relative z-20 -mt-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto" id="impact-stats">
        <div className="bg-white rounded-2xl shadow-xl border border-brand-olive/5 p-8 sm:p-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {presentationData.keyStats.map((stat, idx) => (
            <div key={idx} className="text-center space-y-1">
              <span className="block font-serif font-extrabold text-3xl sm:text-4xl text-brand-olive tracking-tight">
                {stat.value}
              </span>
              <span className="block text-xs font-mono font-bold uppercase tracking-wider text-gray-500">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Program Core Pillars Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="programs-grid-section">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-brand-charcoal mb-4">
            {getLabel('programTitle')}
          </h2>
          <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed">
            {getLabel('programSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programsOverview.map((prog, index) => {
            const Icon = prog.icon;
            return (
              <div 
                key={index} 
                className="bg-white rounded-2xl overflow-hidden border border-brand-olive/10 hover:border-brand-olive/30 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full group"
                id={`program-card-${index}`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={prog.image} 
                    alt={prog.title[language]} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-brand-charcoal/85 backdrop-blur-md text-white font-mono font-extrabold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border border-white/10">
                    {prog.tag[language]}
                  </div>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-lg bg-brand-olive-light flex items-center justify-center text-brand-olive">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-serif font-bold text-base text-brand-charcoal group-hover:text-brand-olive transition-colors">
                        {prog.title[language]}
                      </h3>
                    </div>
                    <p className="text-xs text-gray-600 font-light leading-relaxed">
                      {prog.description[language]}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-gray-100 mt-6">
                    <button
                      onClick={() => handleNavClick(prog.tab, prog.sub)}
                      className="inline-flex items-center text-xs font-bold text-brand-olive hover:text-brand-olive-dark transition-colors cursor-pointer group"
                    >
                      <span>
                        {language === 'kh' ? 'អានបន្ថែម' : language === 'fr' ? 'En savoir plus' : 'Read Program Details'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1 transform group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Founder Testimony / Quote Block */}
      <section className="bg-brand-olive-light/50 py-20 px-4 sm:px-6 lg:px-8 border-y border-brand-olive/10" id="founder-testimony">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="relative inline-block">
            <span className="absolute -top-10 -left-10 font-serif font-bold text-8xl text-brand-olive/20 tracking-tighter">“</span>
            <p className="font-serif italic text-lg sm:text-xl lg:text-2xl text-brand-charcoal leading-relaxed relative z-10 max-w-3xl mx-auto">
              {getLabel('founderQuote')}
            </p>
            <span className="absolute -bottom-14 -right-10 font-serif font-bold text-8xl text-brand-olive/20 tracking-tighter">”</span>
          </div>

          <div className="pt-6 flex flex-col items-center">
            <img 
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150" 
              alt="Benoît Duchâteau-Arminjon" 
              className="w-16 h-16 rounded-full object-cover border-2 border-brand-olive shadow-md mb-3"
              referrerPolicy="no-referrer"
            />
            <h4 className="font-serif font-bold text-sm text-brand-charcoal">Mr. Benoît Duchâteau-Arminjon</h4>
            <p className="text-[11px] font-mono font-bold text-brand-ochre uppercase tracking-wider">
              {language === 'kh' ? 'ស្ថាបនិក និងប្រធានកិត្តិយស' : language === 'fr' ? 'Fondateur et Président d’Honneur' : 'Founder & Honorary Chairman'}
            </p>
          </div>
        </div>
      </section>

      {/* 5. Highlighted Action Portals (Volunteer & Partner Gateway) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="gateways">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Gateway 1: Corporate Partner */}
          <div className="bg-gradient-to-br from-brand-charcoal to-brand-olive-dark text-white rounded-2xl p-8 sm:p-10 flex flex-col justify-between shadow-lg relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-olive/10 rounded-full blur-2xl group-hover:bg-brand-olive/20 transition-all" />
            <div className="space-y-4">
              <span className="inline-flex items-center text-[10px] font-mono font-bold bg-brand-olive/30 border border-brand-olive/20 text-brand-gold uppercase tracking-widest px-3 py-1 rounded-full">
                For Corporations & Funds
              </span>
              <h3 className="font-serif font-bold text-xl sm:text-2xl">
                {language === 'kh' ? 'ដៃគូសហការ និងមូលនិធិសប្បុរសធម៌' : language === 'fr' ? 'Mécénat & Partenariats' : 'Sustainable Corporate Partnerships'}
              </h3>
              <p className="text-xs text-gray-300 font-light leading-relaxed max-w-md">
                {language === 'kh' ? 'ចូលរួមចំណែកក្នុងការអភិវឌ្ឍប្រកបដោយនិរន្តរភាព និងទំនួលខុសត្រូវសង្គម។' : language === 'fr' ? 'Co-construisez des projets à fort impact social et engagez vos collaborateurs.' : 'Support special needs schools, eye clinics, or student workshops with custom co-funding mechanisms.'}
              </p>
            </div>
            <div className="pt-8">
              <button
                onClick={() => handleNavClick('get-involved', 'become-partner')}
                className="inline-flex items-center justify-center space-x-2 bg-brand-olive hover:bg-brand-olive/95 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-md transition-colors cursor-pointer"
              >
                <span>
                  {language === 'kh' ? 'ស្វែងយល់អំពីការក្លាយជាដៃគូ' : language === 'fr' ? 'Devenir Partenaire' : 'Become a Partner'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Gateway 2: Individuals / Volunteer */}
          <div className="bg-white border border-brand-olive/10 hover:border-brand-olive/30 text-brand-charcoal rounded-2xl p-8 sm:p-10 flex flex-col justify-between shadow-md hover:shadow-lg transition-all group">
            <div className="space-y-4">
              <span className="inline-flex items-center text-[10px] font-mono font-bold bg-brand-olive-light text-brand-olive uppercase tracking-widest px-3 py-1 rounded-full">
                For Individuals
              </span>
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-brand-charcoal">
                {language === 'kh' ? 'ផ្ទេរចំណេះដឹង និងចុះស្ម័គ្រចិត្ត' : language === 'fr' ? 'Transférer vos Compétences' : 'Skills-Transfer & Volunteering'}
              </h3>
              <p className="text-xs text-gray-600 font-light leading-relaxed max-w-md">
                {language === 'kh' ? 'ជួយបណ្ដុះបណ្ដាលបុគ្គលិក និងផ្ដល់ការគាំទ្រឯកទេសដល់កុមារគរថ្លង់/ពិការភ្នែក។' : language === 'fr' ? 'Partagez votre expertise en éducation spéciale, ergothérapie ou administration.' : 'Join our educational committees in Cambodia or support global branches with administrative or language crafts.'}
              </p>
            </div>
            <div className="pt-8">
              <button
                onClick={() => handleNavClick('get-involved', 'volunteer')}
                className="inline-flex items-center justify-center space-x-2 bg-brand-ochre hover:bg-brand-ochre/95 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-md transition-colors cursor-pointer"
              >
                <span>
                  {language === 'kh' ? 'ស្វែងយល់អំពីការចុះស្ម័គ្រចិត្ត' : language === 'fr' ? 'Rejoindre l’Équipe' : 'Volunteer with Us'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 6. Recent News & Spotlight Slider */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-gray-100" id="recent-news">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
          <div>
            <h2 className="font-serif font-bold text-3xl text-brand-charcoal mb-3">
              {language === 'kh' ? 'ព័ត៌មាន និងព្រឹត្តិការណ៍ចុងក្រោយ' : language === 'fr' ? 'Actualités Récentes' : 'Latest Field News'}
            </h2>
            <p className="text-xs text-gray-500 font-light max-w-xl">
              {language === 'kh' ? 'តាមដានសកម្មភាព បេសកកម្ម និងផលប៉ះពាល់ចុងក្រោយរបស់យើងក្នុងសហគមន៍។' : language === 'fr' ? 'Découvrez les dernières avancées de nos projets d’inclusion au Cambodge.' : 'Read fresh stories about school handovers, screening camps, and inclusive policy milestones.'}
            </p>
          </div>
          <button
            onClick={() => handleNavClick('news')}
            className="mt-4 sm:mt-0 inline-flex items-center text-xs font-bold text-brand-olive hover:text-brand-olive-dark cursor-pointer group"
          >
            <span>
              {language === 'kh' ? 'មើលព័ត៌មានទាំងអស់' : language === 'fr' ? 'Voir toutes les actus' : 'View All News & Press'}
            </span>
            <ArrowRight className="w-4 h-4 ml-1.5 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {newsArticles.slice(0, 2).map((article) => (
            <div 
              key={article.id}
              className="bg-white border border-brand-olive/5 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row group"
            >
              <div className="relative w-full sm:w-44 h-48 sm:h-auto shrink-0 overflow-hidden">
                <img 
                  src={article.imageUrl} 
                  alt={article.title} 
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-ochre">
                      {article.category}
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono">
                      {article.date}
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-sm text-brand-charcoal group-hover:text-brand-olive transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed font-light">
                    {article.excerpt}
                  </p>
                </div>
                <button
                  onClick={() => handleNavClick('news')}
                  className="mt-4 text-left text-xs font-bold text-brand-olive hover:underline cursor-pointer"
                >
                  {language === 'kh' ? 'អានលម្អិត' : language === 'fr' ? 'Lire la suite' : 'Read Article'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
