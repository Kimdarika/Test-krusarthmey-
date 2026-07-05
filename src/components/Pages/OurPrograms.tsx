import { motion } from 'motion/react';
import { BookOpen, ShieldAlert, Sparkles, HeartHandshake, CheckCircle2, Award, Calendar, Quote } from 'lucide-react';
import { SubTab } from '../../types';
import Hero from '../Hero';
import { programsData } from '../../data';

interface OurProgramsProps {
  subTab: SubTab;
  language: 'en' | 'kh' | 'fr';
}

export default function OurPrograms({ subTab, language }: OurProgramsProps) {
  
  const labels = {
    coreObjective: { en: 'Our Approach & Impact', kh: 'វិធីសាស្ត្រ និងការជះឥទ្ធិពលរបស់យើង', fr: 'Notre Approche & Impact' },
    pillarTitle: { en: 'Core Strategic Pillars', kh: 'សសរស្ដម្ភយុទ្ធសាស្ត្រស្នូល', fr: 'Nos Piliers Stratégiques' },
    ctaTitle: { en: 'Empower a Cambodian Child Today', kh: 'ផ្តល់អំណាចដល់កុមារកម្ពុជានៅថ្ងៃនេះ', fr: 'Soutenir un Enfant Aujourd’hui' },
    ctaBtn: { en: 'Support This Program', kh: 'ចូលរួមគាំទ្រកម្មវិធីនេះ', fr: 'Soutenir ce Programme' }
  };

  const getLabel = (key: keyof typeof labels) => labels[key][language] || labels[key]['en'];

  // Render Subpage content based on subTab
  const renderProgramContent = () => {
    switch (subTab) {
      
      // SUBPAGE 1: Child Welfare & Family Reintegration
      case 'child-welfare':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-16 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
            id="prog-welfare"
          >
            {/* Approach Block */}
            <div className="bg-white border border-brand-olive/10 rounded-2xl p-8 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-2 space-y-4">
                <span className="text-[10px] font-mono font-bold uppercase text-brand-ochre tracking-widest block">
                  {getLabel('coreObjective')}
                </span>
                <h3 className="font-serif font-bold text-xl sm:text-2xl text-brand-charcoal">
                  {language === 'kh' ? 'ការពារ និងស្ដារឡើងវិញនូវកុមារងាយរងគ្រោះបំផុត' : language === 'fr' ? 'Protéger et réintégrer les enfants vulnérables' : 'Shielding and Reintegrating Vulnerable Youth'}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                  {language === 'kh'
                    ? 'យើងការពារកុមារពីការកេងប្រវ័ញ្ច ភាពក្រីក្រខ្លាំង និងការរំលោភបំពាន។ យើងជឿជាក់ថាកុមារលូតលាស់បានល្អបំផុតនៅក្នុងបរិយាកាសគ្រួសារដែលគាំទ្រ ដូច្នេះការថែទាំក្នុងផ្ទះមជ្ឈមណ្ឌលគឺជាជម្រើសចុងក្រោយបំផុតរបស់យើង។'
                    : language === 'fr'
                    ? 'Nous protégeons les enfants contre l’exploitation, la pauvreté extrême et les abus. Nous sommes convaincus que la réintégration dans une structure familiale ou chez des proches bienveillants est la clé d’une vie solide.'
                    : programsData.childWelfare.objectives
                  }
                </p>
              </div>

              {/* Quick Stat / Quote bubble */}
              <div className="bg-brand-olive-light/40 border border-brand-olive-light rounded-xl p-6 space-y-4 text-center lg:text-left">
                <ShieldAlert className="w-8 h-8 text-brand-olive mx-auto lg:mx-0 animate-pulse" />
                <blockquote className="font-serif italic text-xs text-brand-charcoal leading-relaxed">
                  {language === 'kh' ? '“កុមារគ្រប់រូបសមនឹងទទួលបានគ្រួសារដែលមានសុវត្ថិភាព និងក្តីស្រឡាញ់។”' : language === 'fr' ? '« Chaque enfant a le droit fondamental de grandir protégé dans sa propre famille. »' : '“Every child deserves a secure family environment, free from street dangers and exploitation.”'}
                </blockquote>
              </div>
            </div>

            {/* Strategic Pillars Grid */}
            <div className="space-y-8">
              <div className="text-center max-w-2xl mx-auto">
                <h3 className="font-serif font-bold text-2xl text-brand-charcoal">
                  {getLabel('pillarTitle')}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {programsData.childWelfare.pillars.map((pillar, idx) => (
                  <div key={idx} className="bg-white border border-gray-100 rounded-2xl p-6 hover:border-brand-olive/20 hover:shadow-sm transition-all flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="w-10 h-10 rounded-xl bg-brand-olive-light flex items-center justify-center text-brand-olive font-mono font-extrabold text-sm">
                        0{idx + 1}
                      </div>
                      <h4 className="font-serif font-bold text-base text-brand-charcoal">
                        {language === 'kh' && idx === 0 ? 'ការធ្វើសមាហរណកម្មគ្រួសារឡើងវិញ'
                          : language === 'kh' && idx === 1 ? 'ផ្ទះស្នាក់នៅបែបគ្រួសារ'
                          : language === 'kh' && idx === 2 ? 'ការការពារកុមារតាមចិញ្ចើមផ្លូវ'
                          : language === 'fr' && idx === 0 ? 'Réintégration Familiale'
                          : language === 'fr' && idx === 1 ? 'Foyers de Type Familial'
                          : language === 'fr' && idx === 2 ? 'Protection des Enfants des Rues'
                          : pillar.title}
                      </h4>
                      <p className="text-xs text-gray-500 font-light leading-relaxed">
                        {language === 'kh' && idx === 0 ? 'យើងស្វែងរកគ្រួសារបង្កើត ឬសាច់ញាតិរបស់កុមារ ដើម្បីបញ្ជូនពួកគេទៅរស់នៅជុំគ្នាវិញ ប្រកបដោយសុវត្ថិភាព រួមទាំងការផ្តល់ហិរញ្ញប្បទាន និងសម្ភារៈសិក្សាជាប្រចាំ។'
                          : language === 'kh' && idx === 1 ? 'សម្រាប់កុមារដែលមិនអាចត្រឡប់ទៅផ្ទះវិញបាន យើងដំណើរការផ្ទះស្នាក់នៅជាក្រុមបែបគ្រួសារតូចៗ ដោយមាន "ម្តាយផ្ទះ" ថែទាំយ៉ាងកក់ក្តៅ និងមានរបៀបរៀបរយ។'
                          : language === 'kh' && idx === 2 ? 'មជ្ឈមណ្ឌលរបស់យើងនៅសៀមរាប ផ្តល់សុវត្ថិភាពភ្លាមៗ អាហារក្តៅៗ ទឹកស្អាត ការពិនិត្យសុខភាពបឋម និងការអប់រំក្រៅប្រព័ន្ធដល់កុមារតាមចិញ្ចើមផ្លូវ។'
                          : language === 'fr' && idx === 0 ? 'Recherche active et accompagnement régulier (dons alimentaires, fournitures scolaires) pour ramener l’enfant auprès de sa famille d’origine ou de tuteurs proches.'
                          : language === 'fr' && idx === 1 ? 'Foyers d’accueil chaleureux animés par une mère de maison, garantissant un environnement équilibré pour les enfants sans attaches familiales.'
                          : language === 'fr' && idx === 2 ? 'Centres d’accueil d’urgence en journée à Siem Reap proposant douches, repas, soins de base et éducation non-formelle aux enfants des rues.'
                          : pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        );

      // SUBPAGE 2: Education for Deaf or Blind children
      case 'deaf-blind':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-16 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
            id="prog-education"
          >
            {/* Approach Block */}
            <div className="bg-white border border-brand-olive/10 rounded-2xl p-8 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-2 space-y-4">
                <span className="text-[10px] font-mono font-bold uppercase text-brand-ochre tracking-widest block">
                  {getLabel('coreObjective')}
                </span>
                <h3 className="font-serif font-bold text-xl sm:text-2xl text-brand-charcoal">
                  {language === 'kh' ? 'ការកសាងប្រព័ន្ធអប់រំពិសេសដំបូងបង្អស់នៅកម្ពុជា' : language === 'fr' ? 'Invention de la scolarité spéciale au Cambodge' : 'Constructing sensory-inclusive systems from scratch'}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                  {language === 'kh'
                    ? 'មុនពេលគ្រួសារថ្មីចាប់ផ្តើម កុមារគរថ្លង់ ឬពិការភ្នែកនៅកម្ពុជា គ្មានឱកាសទទួលបានការសិក្សាទាល់តែសោះ។ យើងបានកសាងប្រព័ន្ធទាំងមូលឡើងវិញ៖ បង្កើតអក្សរស្ទាប (Braille) ធ្វើស្ដង់ដារភាសាសញ្ញា និងបោះពុម្ពសៀវភៅសិក្សា។'
                    : language === 'fr'
                    ? 'Avant notre action, aucun enfant aveugle ou sourd ne pouvait aller à l’école. Krousar Thmey a inventé le braille khmer, normalisé la langue des signes du pays, imprimé les premiers livres et intégré les enfants au réseau public.'
                    : programsData.deafBlind.objectives
                  }
                </p>
              </div>

              {/* Stat badges */}
              <div className="bg-brand-olive-light/40 border border-brand-olive-light rounded-xl p-6 space-y-4">
                <BookOpen className="w-8 h-8 text-brand-olive" />
                <ul className="space-y-2 text-xs font-semibold text-brand-charcoal">
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-olive" />
                    <span>5 Schools Handed to MoEYS</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-olive" />
                    <span>Official CSL Standardized</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Strategic Pillars Grid */}
            <div className="space-y-8">
              <div className="text-center max-w-2xl mx-auto">
                <h3 className="font-serif font-bold text-2xl text-brand-charcoal">
                  {getLabel('pillarTitle')}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {programsData.deafBlind.pillars.map((pillar, idx) => (
                  <div key={idx} className="bg-white border border-gray-100 rounded-2xl p-6 hover:border-brand-olive/20 hover:shadow-sm transition-all flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="w-8 h-8 rounded-lg bg-brand-olive-light flex items-center justify-center text-brand-olive font-mono font-extrabold text-xs">
                        0{idx + 1}
                      </div>
                      <h4 className="font-serif font-bold text-base text-brand-charcoal">
                        {language === 'kh' && idx === 0 ? 'សាលារៀនជំនាញពិសេសទាំង៥'
                          : language === 'kh' && idx === 1 ? 'អក្សរស្ទាបខ្មែរ និងភាសាសញ្ញាកម្ពុជា'
                          : language === 'kh' && idx === 2 ? 'ការបណ្តុះបណ្តាលគ្រូ និងសមាហរណកម្ម'
                          : language === 'kh' && idx === 3 ? 'ការពិនិត្យភ្នែក និងឧបករណ៍ជំនួយត្រចៀក'
                          : language === 'fr' && idx === 0 ? '5 Écoles Spécialisées'
                          : language === 'fr' && idx === 1 ? 'Braille Khmer & Langue des Signes'
                          : language === 'fr' && idx === 2 ? 'Formation d’Enseignants d’État'
                          : language === 'fr' && idx === 3 ? 'Dépistage Optique & Auditif'
                          : pillar.title}
                      </h4>
                      <p className="text-xs text-gray-500 font-light leading-relaxed">
                        {language === 'kh' && idx === 0 ? 'យើងបានបង្កើត និងបំពាក់ឧបករណ៍សាលារៀនពិសេសចំនួន៥ នៅភ្នំពេញ សៀមរាប បាត់ដំបង និងកំពង់ចាម ដោយបម្រើសិស្សចាប់ពីមត្តេយ្យដល់ថ្នាក់ទី១២។'
                          : language === 'kh' && idx === 1 ? 'យើងបានបង្កើតកូដអក្សរស្ទាបខ្មែរផ្លូវការ និងបង្កើតគណៈកម្មាធិការភាសាសញ្ញាកម្ពុជា ធ្វើស្ដង់ដារវាក្យសព្ទរហូតដល់ជាង ៣,០០០សញ្ញា។'
                          : language === 'kh' && idx === 2 ? 'យើងបណ្តុះបណ្តាលគ្រូបង្រៀនរដ្ឋលើវិធីសាស្ត្រគរុកោសល្យពិសេស និងគាំទ្រការផ្ទេរសិស្សដែលមានបញ្ហា حواس ឱ្យទៅរៀនរួមគ្នាជាមួយសាលារដ្ឋធម្មតា។'
                          : language === 'kh' && idx === 3 ? 'យើងចុះពិនិត្យភ្នែក និងត្រចៀកនៅក្នុងសហគមន៍ជនបទ ចែកវ៉ែនតា ឧបករណ៍ជំនួយការស្តាប់ និងបញ្ជូនកុមារទៅវះកាត់ភ្នែកឡើងបាយដោយឥតគិតថ្លៃ។'
                          : language === 'fr' && idx === 0 ? 'Structures construites de toutes pièces à Phnom Penh, Siem Reap, Battambang et Kampong Cham pour scolariser les aveugles et sourds du CP à la Terminale.'
                          : language === 'fr' && idx === 1 ? 'Création de l’écriture braille nationale en khmer et standardisation de la Langue des Signes Cambodgienne avec un dictionnaire illustré de plus de 3 000 mots.'
                          : language === 'fr' && idx === 2 ? 'Formation approfondie de professeurs de l’Éducation Nationale aux codes d’apprentissage spéciaux pour inclure les élèves dans les classes publiques ordinaires.'
                          : language === 'fr' && idx === 3 ? 'Campagnes de santé itinérantes en brousse, don d’appareils auditifs, verres correcteurs et opérations pédiatriques de la cataracte.'
                          : pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        );

      // SUBPAGE 3: Cultural & Artistic Development
      case 'cultural':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-16 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
            id="prog-cultural"
          >
            {/* Approach Block */}
            <div className="bg-white border border-brand-olive/10 rounded-2xl p-8 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-2 space-y-4">
                <span className="text-[10px] font-mono font-bold uppercase text-brand-ochre tracking-widest block">
                  {getLabel('coreObjective')}
                </span>
                <h3 className="font-serif font-bold text-xl sm:text-2xl text-brand-charcoal">
                  {language === 'kh' ? 'សិល្បៈជាស្ពានដើម្បីព្យាបាល និងស្វែងរកអត្តសញ្ញាណ' : language === 'fr' ? 'La culture comme thérapie et émancipation' : 'Traditional arts as channels for healing & identity'}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                  {language === 'kh'
                    ? 'នៅក្នុងប្រទេសដែលកំពុងងើបឡើងវិញពីរបួសផ្លូវចិត្ត ការតភ្ជាប់វប្បធម៌គឺជាការព្យាបាលដ៏ល្អ។ យើងប្រើប្រាស់តន្ត្រីបុរាណខ្មែរ របាំ ល្ខោនស្រមោលស្បែកធំ និងសិល្បៈសូនរូប ដើម្បីផ្តល់មោទនភាព និងឱកាសច្នៃប្រឌិតដល់កុមារ។'
                    : language === 'fr'
                    ? 'Dans un pays marqué par son histoire, la culture est une thérapie précieuse. Nos ateliers de danse classique, orchestre de roneat, théâtre d’ombres et sculpture transmettent de la fierté et redonnent confiance aux enfants.'
                    : programsData.cultural.objectives
                  }
                </p>
              </div>

              {/* Special Performance Highlight Card */}
              <div className="bg-brand-olive-light/40 border border-brand-olive-light rounded-xl p-6 text-center space-y-3">
                <Sparkles className="w-8 h-8 text-brand-olive mx-auto animate-bounce" />
                <h4 className="font-serif font-bold text-xs text-brand-charcoal">
                  {language === 'kh' ? 'ការសម្តែងនៅ Chaktomuk' : language === 'fr' ? 'Spectacle à Chaktomuk' : 'Chaktomuk Theatre Concert'}
                </h4>
                <p className="text-[10px] text-gray-500">
                  {language === 'kh' ? 'សិស្សគរថ្លង់សម្តែងរបាំអប្សរា ដោយការសម្របសម្រួលតាមរំញ័រវាយស្គរ។' : language === 'fr' ? 'Nos danseurs sourds se synchronisent sur scène grâce aux vibrations du tambour.' : 'Deaf students synchronizing elegant Apsara gestures to visual drum cues.'}
                </p>
              </div>
            </div>

            {/* Strategic Pillars Grid */}
            <div className="space-y-8">
              <div className="text-center max-w-2xl mx-auto">
                <h3 className="font-serif font-bold text-2xl text-brand-charcoal">
                  {getLabel('pillarTitle')}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {programsData.cultural.pillars.map((pillar, idx) => (
                  <div key={idx} className="bg-white border border-gray-100 rounded-2xl p-6 hover:border-brand-olive/20 hover:shadow-sm transition-all flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="w-8 h-8 rounded-lg bg-brand-olive-light flex items-center justify-center text-brand-olive font-mono font-extrabold text-xs">
                        0{idx + 1}
                      </div>
                      <h4 className="font-serif font-bold text-base text-brand-charcoal">
                        {language === 'kh' && idx === 0 ? 'តន្ត្រីប្រពៃណី (ពិណពាទ្យ និងមហោរី)'
                          : language === 'kh' && idx === 1 ? 'របាំបុរាណ និងរបាំប្រជាប្រិយខ្មែរ'
                          : language === 'kh' && idx === 2 ? 'ល្ខោនស្រមោលស្បែកធំ'
                          : language === 'kh' && idx === 3 ? 'សិល្បៈជាឧបករណ៍ព្យាបាល'
                          : language === 'fr' && idx === 0 ? 'Musique Traditionnelle (Pinpeat & Mohori)'
                          : language === 'fr' && idx === 1 ? 'Danse Classique & Populaire'
                          : language === 'fr' && idx === 2 ? 'Théâtre d’Ombres (Sbek Thom)'
                          : language === 'fr' && idx === 3 ? 'Arts Plastiques & Thérapie'
                          : pillar.title}
                      </h4>
                      <p className="text-xs text-gray-500 font-light leading-relaxed">
                        {language === 'kh' && idx === 0 ? 'កុមាររៀនលេងឧបករណ៍ភ្លេងបុរាណខ្មែរដូចជា រនាត គងវង់ និងទ្រ ដើម្បីថែរក្សាបេតិកភណ្ឌតន្ត្រីជាតិដ៏មានតម្លៃ។'
                          : language === 'kh' && idx === 1 ? 'សិស្សហាត់សម្តែងកាយវិការដ៏ទន់ភ្លន់នៃរបាំអប្សរា និងរបាំប្រជាប្រិយទាក់ទងនឹងជីវភាពកសិកម្ម ក្រោមការបង្វឹកពីគ្រូរបាំជើងចាស់។'
                          : language === 'kh' && idx === 2 ? 'សាលារៀនរបស់យើងបង្រៀនគូរ កាត់ស្បែក និងសម្តែងល្ខោនស្រមោល ដោយនាំយករឿង រាមកេរ្តិ៍ មកបង្ហាញជូនទស្សនិកជន។'
                          : language === 'kh' && idx === 3 ? 'ថ្នាក់រៀនគំនូរ ចម្លាក់ដីឥដ្ឋ និងសិប្បកម្មប្រចាំសប្តាហ៍ ផ្តល់ឱ្យកុមារនូវឱកាសបញ្ចេញមតិយោបល់ និងកាត់បន្ថយភាពតានតឹងផ្លូវចិត្ត។'
                          : language === 'fr' && idx === 0 ? 'Apprentissage d’instruments anciens comme le Roneat (xylophone) ou le Tro (violon), de génération en génération.'
                          : language === 'fr' && idx === 1 ? 'Grands gestes minutieux de l’Apsara d’Angkor ou danses d’agriculteurs mimant la récolte de riz.'
                          : language === 'fr' && idx === 2 ? 'Fabrication artisanale de grandes marionnettes en cuir de buffle sculpté et orchestration de récits tirés du Ramayana khmer.'
                          : language === 'fr' && idx === 3 ? 'Dessin, poterie et tressage pour s’exprimer sans mots et libérer le potentiel créateur de chaque enfant.'
                          : pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  // Resolve page titles and background banners
  const pageDetails = {
    'child-welfare': {
      title: language === 'kh' ? 'សុខុមាលភាព និងការការពារកុមារ' : language === 'fr' ? 'Protection & Réintégration de l’Enfance' : 'Child Welfare & Protection',
      subtitle: language === 'kh' ? 'ផ្តល់ជម្រក សុវត្ថិភាព និងការស្វែងរកសមាហរណកម្មគ្រួសារសម្រាប់កុមារងាយរងគ្រោះ។' : language === 'fr' ? 'Garantir la sécurité des enfants des rues et accompagner leur retour en famille.' : 'Securing local shelter, biological trace, and stable family reintegration structures.',
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200'
    },
    'deaf-blind': {
      title: language === 'kh' ? 'ការអប់រំកុមារគរថ្លង់ ឬពិការភ្នែក' : language === 'fr' ? 'Éducation des Sourds ou Aveugles' : 'Education for Deaf or Blind',
      subtitle: language === 'kh' ? 'កម្មវិធីអប់រំពិសេសដំបូងបង្អស់នៅកម្ពុជា ដែលឥឡូវនេះត្រូវបានបញ្ចូលទៅក្នុងសាលារដ្ឋ។' : language === 'fr' ? 'Pionnier de la scolarité spécialisée au Cambodge, désormais intégrée à l’Éducation Nationale.' : 'The historic framework developed for sensory-impaired children, now state-operated.',
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200'
    },
    'cultural': {
      title: language === 'kh' ? 'ការអភិវឌ្ឍវប្បធម៌ និងសិល្បៈប្រពៃណី' : language === 'fr' ? 'Développement Culturel & Artistique' : 'Cultural & Artistic Development',
      subtitle: language === 'kh' ? 'អភិរក្ស និងបណ្ដុះបណ្ដាលតន្ត្រីបុរាណ របាំ និងល្ខោនស្រមោលស្បែកធំ។' : language === 'fr' ? 'Faire revivre la danse, la musique et le théâtre d’ombres comme vecteurs d’inclusion.' : 'Reviving classical music, traditional dance, shadow puppets, and crafts for child therapy.',
      image: 'https://images.unsplash.com/photo-1508962914676-134849a727f0?q=80&w=1200'
    }
  }[subTab] || {
    title: 'Our Programs',
    subtitle: 'Learn about Krousar Thmey field activities',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200'
  };

  return (
    <div className="bg-brand-cream" id="programs-container">
      {/* Hero Header */}
      <Hero 
        title={pageDetails.title} 
        subtitle={pageDetails.subtitle} 
        image={pageDetails.image} 
        category={language === 'kh' ? 'កម្មវិធីរបស់យើង' : language === 'fr' ? 'Nos Programmes' : 'Our Programs'}
      />

      {/* Main Dynamic Content Slot */}
      <div className="pb-16" id="program-content-slot">
        {renderProgramContent()}
      </div>
    </div>
  );
}
