import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, History, Award, Handshake, Landmark, ArrowRight, Heart, Calendar, FileText, CheckCircle } from 'lucide-react';
import { SubTab } from '../../types';
import Hero from '../Hero';
import { 
  presentationData, 
  historyMilestones, 
  awardsData, 
  partnersData, 
  transparencyData 
} from '../../data';

interface WhoWeAreProps {
  subTab: SubTab;
  language: 'en' | 'kh' | 'fr';
}

export default function WhoWeAre({ subTab, language }: WhoWeAreProps) {
  const [partnerFilter, setPartnerFilter] = useState<'All' | 'Institutional' | 'Corporate' | 'NGO'>('All');
  const [hoveredMilestone, setHoveredMilestone] = useState<string | null>(null);

  // Labels
  const labels = {
    mission: { en: 'Our Mission', kh: 'បេសកកម្មរបស់យើង', fr: 'Notre Mission' },
    vision: { en: 'Our Vision', kh: 'ចក្ខុវិស័យរបស់យើង', fr: 'Notre Vision' },
    values: { en: 'Our Core Values', kh: 'គុណតម្លៃស្នូលរបស់យើង', fr: 'Nos Valeurs Fondamentales' },
    timeline: { en: 'Our Historical Journey', kh: 'ប្រវត្តិនៃការធ្វើដំណើររបស់យើង', fr: 'Notre Parcours Historique' },
    partnerSub: { en: 'Fostering growth through long-term shared goals.', kh: 'ជំរុញការលូតលាស់តាមរយៈគោលដៅរួមគ្នារយៈពេលវែង។', fr: 'Grandir ensemble grâce à des objectifs partagés.' },
    auditNote: { en: 'Financial Accountability', kh: 'គណនេយ្យភាពហិរញ្ញវត្ថុ', fr: 'Responsabilité Financière' },
    boardTitle: { en: 'Board of Directors & Governance', kh: 'ក្រុមប្រឹក្សាភិបាល និងអភិបាលកិច្ច', fr: 'Conseil d’Administration' }
  };

  const getLabel = (key: keyof typeof labels) => labels[key][language] || labels[key]['en'];

  // Filter partners based on state
  const filteredPartners = partnerFilter === 'All' 
    ? partnersData 
    : partnersData.filter(p => p.category === partnerFilter);

  // Render Subpages dynamically
  const renderContent = () => {
    switch (subTab) {
      
      // SUBPAGE 1: Presentation & Mission
      case 'presentation':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-16 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
            id="who-presentation"
          >
            {/* Mission & Vision Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              
              {/* Mission Card */}
              <div className="bg-white border border-brand-olive/10 rounded-2xl p-8 sm:p-10 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
                <div className="absolute top-0 left-0 h-1.5 w-full bg-brand-olive" />
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-brand-olive-light flex items-center justify-center text-brand-olive">
                    <Heart className="w-5 h-5 fill-brand-olive" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-brand-charcoal">{getLabel('mission')}</h3>
                </div>
                <p className="text-sm text-gray-600 font-light leading-relaxed">
                  {language === 'kh' 
                    ? 'ដើម្បីជួយឱ្យកុមារគរថ្លង់ ឬពិការភ្នែក កុមារដែលទទួលបានអត្ថប្រយោជន៍ពីសុខុមាលភាព និងអ្នកដែលស្វែងរកការស្វែងយល់ផ្នែកវប្បធម៌ អាចធ្វើសមាហរណកម្មទៅក្នុងសង្គមកម្ពុជាដោយជោគជ័យ តាមរយៈការអប់រំឯកទេស ការការពារ និងការផ្តល់អំណាចផ្នែកសិល្បៈ។'
                    : language === 'fr'
                    ? 'Permettre aux enfants sourds ou aveugles, aux bénéficiaires de la protection de l’enfance et à ceux qui recherchent un épanouissement culturel de s’intégrer avec succès dans la société cambodgienne grâce à une éducation spécialisée, une protection active et une émancipation artistique.'
                    : presentationData.mission
                  }
                </p>
              </div>

              {/* Vision Card */}
              <div className="bg-white border border-brand-olive/10 rounded-2xl p-8 sm:p-10 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
                <div className="absolute top-0 left-0 h-1.5 w-full bg-brand-ochre" />
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-brand-olive-light flex items-center justify-center text-brand-ochre">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-brand-charcoal">{getLabel('vision')}</h3>
                </div>
                <p className="text-sm text-gray-600 font-light leading-relaxed">
                  {language === 'kh'
                    ? 'ប្រទេសកម្ពុជាមួយ ដែលកុមារគ្រប់រូប ដោយមិនគិតពីសមត្ថភាពរាងកាយ ឬសាវតាសេដ្ឋកិច្ចសង្គម មានឱកាសទទួលបានការអប់រំប្រកបដោយគុណភាព ជម្រកប្រកបដោយសុវត្ថិភាព និងសេរីភាពក្នុងការបញ្ចេញអត្តសញ្ញាណសិល្បៈ និងវប្បធម៌របស់ពួកគេ។'
                    : language === 'fr'
                    ? 'Un Cambodge où chaque enfant, quelles que soient ses aptitudes physiques ou sa situation socio-économique, a accès à une éducation de qualité, à un foyer sûr et à la liberté de s’exprimer à travers son identité artistique et culturelle.'
                    : presentationData.vision
                  }
                </p>
              </div>

            </div>

            {/* Core Values Section */}
            <div className="space-y-8">
              <div className="text-center max-w-3xl mx-auto">
                <h3 className="font-serif font-bold text-2xl sm:text-3xl text-brand-charcoal mb-4">
                  {getLabel('values')}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 font-light leading-relaxed">
                  {language === 'kh' ? 'គោលការណ៍ដែលដឹកនាំសកម្មភាពប្រចាំថ្ងៃ និងយុទ្ធសាស្ត្ររយៈពេលវែងរបស់យើង។' : language === 'fr' ? 'Les principes directeurs qui guident nos actions quotidiennes et nos choix stratégiques.' : 'The guiding principles behind our daily operations, field decisions, and long-term targets.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {presentationData.values.map((val, idx) => (
                  <div key={idx} className="bg-white border border-gray-100 rounded-xl p-6 hover:border-brand-olive/20 hover:shadow-sm transition-all flex items-start space-x-4">
                    <div className="w-8 h-8 rounded-full bg-brand-olive-light shrink-0 flex items-center justify-center text-brand-olive font-mono font-bold text-xs">
                      {idx + 1}
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-serif font-bold text-sm text-brand-charcoal">
                        {language === 'kh' && idx === 0 ? 'សេចក្តីថ្លៃថ្នូរ និងការគោរព'
                          : language === 'kh' && idx === 1 ? 'និរន្តរភាព'
                          : language === 'kh' && idx === 2 ? 'បេតិកភណ្ឌវប្បធម៌'
                          : language === 'kh' && idx === 3 ? 'សុចរិតភាព និងតម្លាភាព'
                          : language === 'fr' && idx === 0 ? 'Dignité & Respect'
                          : language === 'fr' && idx === 1 ? 'Pérennité & Durabilité'
                          : language === 'fr' && idx === 2 ? 'Patrimoine Culturel'
                          : language === 'fr' && idx === 3 ? 'Intégrité & Transparence'
                          : val.title}
                      </h4>
                      <p className="text-xs text-gray-500 font-light leading-relaxed">
                        {language === 'kh' && idx === 0 ? 'យើងជឿជាក់ថាកុមារគ្រប់រូបកើតមកមានតម្លៃ موروث និងសមនឹងទទួលបានជីវិតប្រកបដោយសេចក្តីថ្លៃថ្នូរ គ្មានការរើសអើង និងការមិនយកចិត្តទុកដាក់។'
                          : language === 'kh' && idx === 1 ? 'ដំណោះស្រាយរបស់យើងគឺបង្កើតឡើងដើម្បីស្ថិតស្ថេរ។ យើងបញ្ចូលកម្មវិធីអប់រំពិសេសរបស់យើងដោយផ្ទាល់ទៅក្នុងកម្មវិធីសិក្សាថ្នាក់ជាតិរបស់កម្ពុជាសម្រាប់ការជះឥទ្ធិពលរយៈពេលវែង។'
                          : language === 'kh' && idx === 2 ? 'យើងគោរព និងរក្សាបេតិកភណ្ឌវប្បធម៌ដ៏សម្បូរបែបរបស់កម្ពុជា ដោយប្រើប្រាស់សិល្បៈប្រពៃណី និងការសម្តែងជាឧបករណ៍សម្រាប់ព្យាបាល ការបញ្ចេញមតិ និងមោទនភាពជាតិ។'
                          : language === 'kh' && idx === 3 ? 'យើងរក្សាបាននូវស្តង់ដារខ្ពស់បំផុតនៃគណនេយ្យភាពហិរញ្ញវត្ថុ អភិបាលកិច្ច និងការរាយការណ៍សម្រាប់ម្ចាស់ជំនួយ ដៃគូ និងកុមារដែលយើងបម្រើ។'
                          : language === 'fr' && idx === 0 ? 'Chaque enfant naît avec une valeur intrinsèque et mérite de grandir dans la dignité, l’amour, et à l’abri de toute négligence ou maltraitance.'
                          : language === 'fr' && idx === 1 ? 'Nos actions s’inscrivent dans la durée. Nous intégrons nos écoles spécialisées dans le cursus de l’Éducation Nationale pour garantir un avenir viable.'
                          : language === 'fr' && idx === 2 ? 'Nous honorons le riche héritage khmer en utilisant les arts traditionnels comme vecteur de thérapie, d’affirmation de soi et de fierté nationale.'
                          : language === 'fr' && idx === 3 ? 'Nous maintenons des audits indépendants annuels stricts et partageons des rapports de gestion limpides avec tous nos soutiens.'
                          : val.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        );

      // SUBPAGE 2: Our History Timeline
      case 'history':
        return (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
            id="who-history"
          >
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h3 className="font-serif font-bold text-2xl sm:text-3xl text-brand-charcoal mb-4">
                {getLabel('timeline')}
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 font-light">
                {language === 'kh' ? 'ការឆ្លងកាត់ដំណើររយៈពេលជាង ៣០ឆ្នាំ ដើម្បីស្ដារ និងអប់រំកុមារកម្ពុជា។' : language === 'fr' ? 'Plus de 30 ans d’engagement infatigable pour les enfants du Cambodge.' : 'Chronological milestones detailing our origins at refugee camps to nationwide educational inclusion.'}
              </p>
            </div>

            {/* Timeline Tree */}
            <div className="relative border-l-2 border-brand-olive/20 ml-4 md:ml-32 space-y-12 pb-8">
              {historyMilestones.map((milestone, idx) => (
                <div 
                  key={idx} 
                  className="relative pl-8 group cursor-pointer"
                  onMouseEnter={() => setHoveredMilestone(milestone.year)}
                  onMouseLeave={() => setHoveredMilestone(null)}
                >
                  {/* Timeline bullet dot */}
                  <div className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-brand-cream transition-all duration-300 ${
                    hoveredMilestone === milestone.year 
                      ? 'bg-brand-ochre scale-125 ring-4 ring-brand-ochre/15' 
                      : 'bg-brand-olive group-hover:bg-brand-ochre'
                  }`} />

                  {/* Left-side Year Label on Desktop */}
                  <div className="hidden md:block absolute -left-32 top-0.5 w-24 text-right font-mono font-extrabold text-lg text-brand-olive group-hover:text-brand-ochre transition-colors">
                    {milestone.year}
                  </div>

                  {/* Content Container */}
                  <div className="bg-white border border-gray-100 rounded-xl p-6 group-hover:border-brand-olive/20 group-hover:shadow-sm transition-all duration-200">
                    {/* Mobile Year Badge */}
                    <div className="md:hidden inline-block bg-brand-olive-light text-brand-olive font-mono font-extrabold text-xs px-2.5 py-1 rounded mb-2.5">
                      {milestone.year}
                    </div>
                    <h4 className="font-serif font-bold text-base text-brand-charcoal mb-2 group-hover:text-brand-olive transition-colors">
                      {language === 'kh' && idx === 0 ? 'ផ្កាភ្លើងដំបូងនៅជំរុំសាយធូ (Site II)'
                        : language === 'kh' && idx === 1 ? 'សាលាដំបូងសម្រាប់កុមារពិការភ្នែក'
                        : language === 'kh' && idx === 2 ? 'សាលាដំបូងសម្រាប់កុមារថ្លង់'
                        : language === 'kh' && idx === 3 ? 'សមាហរណកម្មសុខុមាលភាពកុមារ'
                        : language === 'kh' && idx === 4 ? 'ការទទួលស្គាល់ពីយូណេស្កូ (UNESCO)'
                        : language === 'kh' && idx === 5 ? 'ការផ្ទេរសាលាចូលទៅក្នុងប្រព័ន្ធរដ្ឋ'
                        : language === 'kh' && idx === 6 ? 'ជើងមេឃឌីជីថល'
                        : language === 'fr' && idx === 0 ? 'Le départ au Camp Site II'
                        : language === 'fr' && idx === 1 ? 'Première école d’aveugles'
                        : language === 'fr' && idx === 2 ? 'Première école de sourds'
                        : language === 'fr' && idx === 3 ? 'Foyers d’accueil familial'
                        : language === 'fr' && idx === 4 ? 'Prix d’Excellence UNESCO'
                        : language === 'fr' && idx === 5 ? 'Transfert à l’Éducation Nationale'
                        : language === 'fr' && idx === 6 ? 'L’envol technologique'
                        : milestone.title}
                    </h4>
                    <p className="text-xs text-gray-500 font-light leading-relaxed">
                      {language === 'kh' && idx === 0 ? 'គ្រួសារថ្មី ត្រូវបានបង្កើតឡើងដោយលោក បេណូអា ឌុយសាតូ អាមីងហ្សុង នៅក្នុងជំរុំជនភៀសខ្លួនសាយធូតាមបណ្តោយព្រំដែនថៃ-កម្ពុជា ដើម្បីជួយកុមារកំព្រា និងកុមារងាយរងគ្រោះបំផុត។'
                        : language === 'kh' && idx === 1 ? 'មូលនិធិបានបង្កើតសាលារៀនដំបូងបង្អស់របស់កម្ពុជាសម្រាប់កុមារពិការភ្នែកនៅភ្នំពេញ ដោយអភិវឌ្ឍប្រព័ន្ធអក្សរស្ទាបខ្មែរ (Khmer Braille) ថ្មីស្រឡាង។'
                        : language === 'kh' && idx === 2 ? 'ដោយយល់ឃើញពីកង្វះខាតដ៏ធំធេង គ្រួសារថ្មីបានចាប់ផ្តើមសាលាដំបូងសម្រាប់កុមារគរថ្លង់ ដោយបង្កើតភាសាសញ្ញាកម្ពុជា (CSL) ជាស្ដង់ដារជាតិ។'
                        : language === 'kh' && idx === 3 ? 'ការបើកដំណើរការការស្វែងរកសាច់ញាតិឡើងវិញ ផ្ទះក្រុមគ្រួសារ និងមជ្ឈមណ្ឌលការពារកុមារតាមចិញ្ចើមផ្លូវ នៅខេត្តសៀមរាប និងបាត់ដំបង។'
                        : language === 'kh' && idx === 4 ? 'ទទួលបានពានរង្វាន់ UNESCO-Hamdan bin Rashid Al-Maktoum សម្រាប់ការអនុវត្ត និងការអនុវត្តឆ្នើមក្នុងការបង្កើនប្រសិទ្ធភាពគ្រូបង្រៀន។'
                        : language === 'kh' && idx === 5 ? 'សមិទ្ធផលប្រវត្តិសាស្ត្រ៖ សាលាពិសេសទាំង៥ ត្រូវបានផ្ទេរជាផ្លូវការទៅក្រោមការគ្រប់គ្រងរបស់ក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS) ដោយគ្រូបង្រៀនក្លាយជាមន្ត្រីរាជការ។'
                        : language === 'kh' && idx === 6 ? 'ការបើកដំណើរការឧបករណ៍អប់រំឌីជីថល កម្មវិធីសិក្សាអេឡិចត្រូនិច និងការផ្សព្វផ្សាយភាសាសញ្ញាកម្ពុជាតាមអ៊ីនធឺណិត។'
                        : language === 'fr' && idx === 0 ? 'Création de Krousar Thmey (« Nouvelle Famille ») par Benoît Duchâteau-Arminjon dans le camp de réfugiés de Site II à la frontière thaïlandaise.'
                        : language === 'fr' && idx === 1 ? 'Fondation de la toute première école pour enfants aveugles à Phnom Penh, avec l’invention du premier système d’écriture Braille en langue khmère.'
                        : language === 'fr' && idx === 2 ? 'Ouverture de la première école de sourds et démarrage de la normalisation de la Langue des Signes Cambodgienne.'
                        : language === 'fr' && idx === 3 ? 'Développement de programmes de protection de l’enfance, de réintégration familiale et ouverture de foyers à Siem Reap et Battambang.'
                        : language === 'fr' && idx === 4 ? 'Remise du prestigieux Prix UNESCO-Hamdan pour l’excellence pédagogique de nos formations professionnalisantes.'
                        : language === 'fr' && idx === 5 ? 'Transfert historique des cinq écoles de l’ONG au Ministère de l’Éducation Nationale cambodgien (MoEYS). Les enseignants deviennent fonctionnaires.'
                        : language === 'fr' && idx === 6 ? 'Mise en place d’outils numériques d’apprentissage accessibles et numérisation intégrale de la langue des signes.'
                        : milestone.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );

      // SUBPAGE 3: Awards & Recognition
      case 'awards':
        return (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12"
            id="who-awards"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {awardsData.map((award) => (
                <div key={award.id} className="bg-white border border-brand-olive/10 hover:border-brand-olive/30 shadow-sm rounded-2xl p-8 hover:shadow-md transition-all flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="bg-brand-olive-light text-brand-olive font-mono font-extrabold text-sm px-3.5 py-1 rounded-lg">
                        {award.year}
                      </span>
                      <Award className="w-8 h-8 text-brand-gold fill-brand-gold/10" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-serif font-bold text-base text-brand-charcoal leading-snug">
                        {language === 'kh' && award.id === 'award-1' ? 'ពានរង្វាន់យូណេស្កូ-ហាំដាន (UNESCO-Hamdan Prize)'
                          : language === 'kh' && award.id === 'award-2' ? 'ពានរង្វាន់កុមារពិភពលោក (World’s Children’s Prize)'
                          : language === 'kh' && award.id === 'award-3' ? 'គ្រឿងឥស្សរិយយសសហមេត្រី (Grand Cross)'
                          : language === 'kh' && award.id === 'award-4' ? 'អង្គការគំរូប្រចាំទសវត្សរ៍'
                          : language === 'fr' && award.id === 'award-1' ? 'Prix UNESCO-Hamdan bin Rashid Al-Maktoum'
                          : language === 'fr' && award.id === 'award-2' ? 'Prix des Enfants du Monde (Suède)'
                          : language === 'fr' && award.id === 'award-3' ? 'Ordre Royal de Sahametrei (Grand-Croix)'
                          : language === 'fr' && award.id === 'award-4' ? 'ONG de la Décennie (CCC)'
                          : award.title}
                      </h4>
                      <p className="text-[11px] font-mono font-bold text-brand-ochre uppercase tracking-wider">
                        {award.authority}
                      </p>
                    </div>
                    <p className="text-xs text-gray-500 font-light leading-relaxed">
                      {language === 'kh' && award.id === 'award-1' ? 'ប្រគល់ជូននៅទីក្រុងប៉ារីស សម្រាប់ការអនុវត្តឆ្នើមក្នុងការអភិវឌ្ឍវិធីសាស្ត្របង្រៀន និងកម្មវិធីអប់រំពិសេសសម្រាប់កុមារគរថ្លង់/ពិការភ្នែក។'
                        : language === 'kh' && award.id === 'award-2' ? 'ហៅម្យ៉ាងទៀតថា "ពានរង្វាន់ណូបែលកុមារ" ប្រគល់ជូនស្ថាបនិក បេណូអា ដោយក្សត្រី Queen Silvia នៃប្រទេសស៊ុយអែត សម្រាប់ការតស៊ូ ២៥ឆ្នាំ ដើម្បីកុមារកម្ពុជា។'
                        : language === 'kh' && award.id === 'award-3' ? 'គ្រឿងឥស្សរិយយសជាតិខ្ពស់បំផុតសម្រាប់ជនបរទេស ផ្តល់ដោយរាជរដ្ឋាភិបាលកម្ពុជា ដើម្បីទទួលស្គាល់សេវាកម្មមនុស្សធម៌ដ៏ឆ្នើម។'
                        : language === 'kh' && award.id === 'award-4' ? 'ទទួលស្គាល់ដោយគណៈកម្មាធិការសហប្រតិបត្តិការដើម្បីកម្ពុជា សម្រាប់អភិបាលកិច្ច និងគណនេយ្យភាពដ៏ល្អឥតខ្ចោះ។'
                        : language === 'fr' && award.id === 'award-1' ? 'Décerné à Paris pour récompenser l’excellence de l’ONG dans la formation d’enseignants spécialisés et de matériel scolaire adapté.'
                        : language === 'fr' && award.id === 'award-2' ? 'Remis au fondateur par la Reine Silvia de Suède, récompensant son action humanitaire unique face au mutisme institutionnel.'
                        : language === 'fr' && award.id === 'award-3' ? 'Plus haute distinction nationale cambodgienne, remise en hommage aux 25 ans d’efforts exceptionnels en faveur des déshérités.'
                        : language === 'fr' && award.id === 'award-4' ? 'Distinction saluant les efforts de l’ONG dans le transfert réussi et éthique de ses structures aux autorités locales.'
                        : award.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );

      // SUBPAGE 4: Partners
      case 'partners':
        return (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12"
            id="who-partners"
          >
            {/* Filtering Anchor Buttons */}
            <div className="flex flex-wrap justify-center gap-3">
              {(['All', 'Institutional', 'Corporate', 'NGO'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setPartnerFilter(filter)}
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer border ${
                    partnerFilter === filter
                      ? 'bg-brand-olive text-white border-brand-olive shadow-sm'
                      : 'bg-white text-gray-500 border-gray-200 hover:text-brand-charcoal hover:bg-gray-50'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Partners Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredPartners.map((partner) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                    key={partner.id}
                    className="bg-white border border-brand-olive/10 hover:border-brand-olive/20 rounded-2xl p-6 hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="inline-block text-[9px] font-mono font-bold bg-brand-olive-light text-brand-olive px-2.5 py-1 rounded-md uppercase tracking-wider">
                          {partner.category}
                        </span>
                        <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-50 flex items-center justify-center">
                          <img src={partner.logoUrl} alt={partner.name} className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-serif font-bold text-sm text-brand-charcoal leading-snug">
                          {partner.name}
                        </h4>
                      </div>
                      <p className="text-xs text-gray-500 font-light leading-relaxed">
                        {language === 'kh' && partner.id === 'partner-1' ? 'ដៃគូរាជរដ្ឋាភិបាលចម្បងរបស់យើង ជួយសម្របសម្រួលសមាហរណកម្មសាលារៀនពិសេសទូទាំងប្រទេស។'
                          : language === 'kh' && partner.id === 'partner-2' ? 'ម្ចាស់ជំនួយដ៏សប្បុរសដល់កម្មវិធីពិនិត្យភ្នែក ចែកវ៉ែនតា និងការថែទាំភ្នែកនៅជនបទកម្ពុជា។'
                          : language === 'kh' && partner.id === 'partner-3' ? 'សហហិរញ្ញប្បទានដល់កម្មវិធីផ្ទេរតួនាទី និងគាំទ្រការបណ្តុះបណ្តាលវិជ្ជាជីវៈយុវជន។'
                          : language === 'kh' && partner.id === 'partner-4' ? 'សហការជាមួយកម្មវិធីវប្បធម៌ ដើម្បីរក្សាតន្ត្រី និងចម្រៀងប្រពៃណីខ្មែរ។'
                          : language === 'kh' && partner.id === 'partner-5' ? 'គាំទ្រសេវាការពារកុមារ និងសមភាពអប់រំនៅខេត្តភាគពាយព្យ។'
                          : language === 'kh' && partner.id === 'partner-6' ? 'ជួយជំរុញការអភិវឌ្ឍហេដ្ឋារចនាសម្ព័ន្ធ និងបន្ទប់ពិសោធន៍ឌីជីថលសម្រាប់សិស្សគរថ្លង់/ពិការភ្នែក។'
                          : language === 'fr' && partner.id === 'partner-1' ? 'Partenaire ministériel clé, facilitateur pour l’intégration des écoles spéciales au cursus d’État.'
                          : language === 'fr' && partner.id === 'partner-2' ? 'Soutien fidèle pour le dépistage rural, l’appareillage auditif et la distribution de lunettes.'
                          : language === 'fr' && partner.id === 'partner-3' ? 'Financement des programmes d’autonomie et d’accès aux métiers pour les jeunes sortants.'
                          : language === 'fr' && partner.id === 'partner-4' ? 'Association oeuvrant à nos côtés pour l’enregistrement et la préservation de chants folkloriques.'
                          : language === 'fr' && partner.id === 'partner-5' ? 'Soutien aux foyers de réintégration ruraux de Siem Reap et Battambang.'
                          : language === 'fr' && partner.id === 'partner-6' ? 'Déploiement d’équipements informatiques et d’ateliers d’écriture numérique.'
                          : partner.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        );

      // SUBPAGE 5: Transparency and Accountability
      case 'transparency':
        return (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16"
            id="who-transparency"
          >
            {/* Audit & Trust Core Section */}
            <div className="bg-white border border-brand-olive/10 rounded-2xl p-8 sm:p-10 shadow-sm flex flex-col lg:flex-row items-center gap-8">
              <div className="w-16 h-16 rounded-2xl bg-brand-olive-light shrink-0 flex items-center justify-center text-brand-olive">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <div className="space-y-3 flex-grow">
                <span className="text-[10px] font-mono font-bold uppercase text-brand-ochre tracking-widest block">
                  {getLabel('auditNote')}
                </span>
                <h3 className="font-serif font-bold text-xl text-brand-charcoal">
                  {language === 'kh' ? 'គណនេយ្យភាពពេញលេញ និងការវាយតម្លៃឯករាជ្យ' : language === 'fr' ? 'Transparence Absolue & Comptes Audités' : 'Full Auditing & Permanent Accountability'}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                  {language === 'kh'
                    ? 'យើងដំណើរការក្រោមច្បាប់តឹងរ៉ឹងបំផុតនៃតម្លាភាពហិរញ្ញវត្ថុ។ គណនីរបស់យើងត្រូវបានពិនិត្យ និងវាយតម្លៃជារៀងរាល់ឆ្នាំដោយក្រុមហ៊ុន Baker Tilly ដែលជាក្រុមហ៊ុនសវនកម្មអន្តរជាតិឯករាជ្យ។ ជាង ៨៧% នៃថវិកាដែលទទួលបាន គឺត្រូវបានប្រើប្រាស់ដោយផ្ទាល់ទៅលើកម្មវិធីវាលនៅកម្ពុជា។'
                    : language === 'fr'
                    ? 'Nous appliquons les critères d’éthique de gestion les plus exigeants. Nos comptes annuels font l’objet d’un audit complet de Baker Tilly. Plus de 87% des fonds collectés sont injectés directement sur le terrain pour nos bénéficiaires cambodgiens.'
                    : transparencyData.narrative
                  }
                </p>
              </div>
            </div>

            {/* Visual SVG Financial Breakdowns Dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12" id="financial-dash">
              
              {/* Financial Allocation Graph Widget */}
              <div className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="space-y-1">
                  <h4 className="font-serif font-bold text-base text-brand-charcoal">
                    {language === 'kh' ? 'ការបែងចែកមូលនិធិសកម្មភាព' : language === 'fr' ? 'Affectation des Dépenses' : 'How Funds are Allocated'}
                  </h4>
                  <p className="text-[11px] text-gray-400 font-sans">
                    {language === 'kh' ? 'ផ្អែកលើរបាយការណ៍ហិរញ្ញវត្ថុដែលបានសវនកម្មចុងក្រោយ' : language === 'fr' ? 'Données issues du dernier rapport d’activité audité' : 'Percentages reflect verified operational expenses'}
                  </p>
                </div>

                <div className="space-y-4">
                  {transparencyData.allocations.map((alloc, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold text-gray-700">
                        <span>
                          {language === 'kh' && idx === 0 ? 'ការអប់រំពិសេសសម្រាប់កុមារគរថ្លង់/ពិការភ្នែក'
                            : language === 'kh' && idx === 1 ? 'សុខុមាលភាព និងការការពារកុមារ'
                            : language === 'kh' && idx === 2 ? 'កម្មវិធីសិល្បៈវប្បធម៌ប្រពៃណី'
                            : language === 'kh' && idx === 3 ? 'ការគ្រប់គ្រង និងអភិបាលកិច្ច'
                            : language === 'kh' && idx === 4 ? 'ការស្វែងរកមូលនិធិ និងទំនាក់ទំនង'
                            : language === 'fr' && idx === 0 ? 'Éducation Spécialisée (Sourds / Aveugles)'
                            : language === 'fr' && idx === 1 ? 'Protection de l’Enfance & Foyers'
                            : language === 'fr' && idx === 2 ? 'Ateliers Artistiques & Culture'
                            : language === 'fr' && idx === 3 ? 'Frais Administratifs & Gestion'
                            : language === 'fr' && idx === 4 ? 'Collecte de fonds & Com'
                            : alloc.name}
                        </span>
                        <span className="font-mono text-brand-olive font-extrabold">{alloc.value}%</span>
                      </div>
                      <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full transition-all duration-1000" 
                          style={{ width: `${alloc.value}%`, backgroundColor: alloc.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Funding Sources Graph Widget */}
              <div className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="space-y-1">
                  <h4 className="font-serif font-bold text-base text-brand-charcoal">
                    {language === 'kh' ? 'ប្រភពចំណូលហិរញ្ញវត្ថុ' : language === 'fr' ? 'Provenance des Ressources' : 'Sources of Funding'}
                  </h4>
                  <p className="text-[11px] text-gray-400 font-sans">
                    {language === 'kh' ? 'បណ្តុំម្ចាស់ជំនួយ និងការគាំទ្រសកល' : language === 'fr' ? 'Origine de nos financements solidaires' : 'Diverse funding sources ensuring stability'}
                  </p>
                </div>

                <div className="space-y-4">
                  {transparencyData.sources.map((src, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold text-gray-700">
                        <span>
                          {language === 'kh' && idx === 0 ? 'ជំនួយពីស្ថាប័ន និងរដ្ឋាភិបាល'
                            : language === 'kh' && idx === 1 ? 'មូលនិធិសហគ្រាស និងក្រុមហ៊ុន'
                            : language === 'kh' && idx === 2 ? 'ការបរិច្ចាគពីបុគ្គលឯកជន'
                            : language === 'kh' && idx === 3 ? 'ការលក់សៀវភៅ និងសម្ភារៈ'
                            : language === 'kh' && idx === 4 ? 'ប្រភពចំណូលផ្សេងៗ'
                            : language === 'fr' && idx === 0 ? 'Subventions d’État & Publiques'
                            : language === 'fr' && idx === 1 ? 'Fondations d’Entreprises'
                            : language === 'fr' && idx === 2 ? 'Donateurs Individuels'
                            : language === 'fr' && idx === 3 ? 'Vente de livres & Artisanat'
                            : language === 'fr' && idx === 4 ? 'Autres Revenus'
                            : src.name}
                        </span>
                        <span className="font-mono text-brand-ochre font-extrabold">{src.value}%</span>
                      </div>
                      <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full transition-all duration-1000" 
                          style={{ width: `${src.value}%`, backgroundColor: src.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Governance Board section */}
            <div className="space-y-8">
              <div className="text-center max-w-2xl mx-auto">
                <h3 className="font-serif font-bold text-xl sm:text-2xl text-brand-charcoal mb-3">
                  {getLabel('boardTitle')}
                </h3>
                <p className="text-xs text-gray-500 font-light">
                  {language === 'kh' ? 'ក្រុមដឹកនាំដែលត្រួតពិនិត្យ និងធានានូវការអនុវត្តត្រឹមត្រូវរបស់សមាគម។' : language === 'fr' ? 'Les personnalités engagées qui veillent au respect de notre éthique.' : 'The executive advisors who safeguard our vision, ensure audits, and steer long-term growth.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {transparencyData.governanceTeam.map((member, idx) => (
                  <div key={idx} className="bg-white border border-gray-100 rounded-xl p-5 text-center space-y-2">
                    <div className="w-12 h-12 rounded-full bg-brand-olive-light text-brand-olive flex items-center justify-center font-bold text-lg font-serif mx-auto">
                      {member.name.split(' ').pop()?.charAt(0)}
                    </div>
                    <div className="space-y-1">
                      <h5 className="font-serif font-bold text-xs text-brand-charcoal">
                        {member.name}
                      </h5>
                      <p className="text-[10px] font-mono font-bold text-brand-ochre uppercase tracking-wider">
                        {language === 'kh' && idx === 0 ? 'ស្ថាបនិក និងប្រធានកិត្តិយស'
                          : language === 'kh' && idx === 1 ? 'ប្រធានប្រតិបត្តិ (កម្ពុជា)'
                          : language === 'kh' && idx === 2 ? 'បេឡាធិការ (បារាំង)'
                          : language === 'kh' && idx === 3 ? 'ក្រុមប្រឹក្សាភិបាល / ឯកទេសកុមារ'
                          : language === 'fr' && idx === 0 ? 'Fondateur et Président d’Honneur'
                          : language === 'fr' && idx === 1 ? 'Présidente Exécutive (Cambodge)'
                          : language === 'fr' && idx === 2 ? 'Trésorier (France)'
                          : language === 'fr' && idx === 3 ? 'Comité Conseil / Pédiatre'
                          : member.role}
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

  // Resolve Titles and Hero backgrounds
  const pageDetails = {
    presentation: {
      title: language === 'kh' ? 'ស្វែងយល់ពីយើង៖ បេសកកម្ម និងគុណតម្លៃ' : language === 'fr' ? 'Qui Sommes-Nous : Mission & Valeurs' : 'Who We Are: Mission & Values',
      subtitle: language === 'kh' ? 'ស្វែងយល់ពីចក្ខុវិស័យ ការប្តេជ្ញាចិត្ត និងគុណតម្លៃស្នូលដែលដឹកនាំការងាររបស់យើងទូទាំងប្រទេស។' : language === 'fr' ? 'Découvrez la vision, l’éthique et les piliers d’apprentissage qui guident nos équipes au quotidien.' : 'Learn about the vision, deep commitments, and core virtues that guide our operations across Cambodia.',
      image: 'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200'
    },
    history: {
      title: language === 'kh' ? 'ប្រវត្តិនៃការបង្កើត និងដំណាក់កាលសំខាន់ៗ' : language === 'fr' ? 'Notre Histoire : 30 ans d’Impact' : 'Our Story: 30 Years of Impact',
      subtitle: language === 'kh' ? 'ដំណើរការប្រវត្តិសាស្ត្រចាប់តាំងពីជំរុំជនភៀសខ្លួន រហូតដល់ការផ្ទេរការគ្រប់គ្រងសាលាជូនរដ្ឋ។' : language === 'fr' ? 'Le récit inspirant de notre évolution, depuis les camps de réfugiés jusqu’au transfert à l’État.' : 'An inspiring archive recording our grassroots rise from border camps to standard public integration.',
      image: 'https://images.unsplash.com/photo-1508962914676-134849a727f0?q=80&w=1200'
    },
    awards: {
      title: language === 'kh' ? 'ពានរង្វាន់ និងការទទួលស្គាល់ជាតិ-អន្តរជាតិ' : language === 'fr' ? 'Distinctions Nationales & Internationales' : 'Awards & Recognition',
      subtitle: language === 'kh' ? 'ពានរង្វាន់ដ៏មានតម្លៃដែលទទួលស្គាល់នូវការប្តេជ្ញាចិត្ត និងភាពជោគជ័យក្នុងការជួយកុមារ។' : language === 'fr' ? 'Les prix internationaux qui saluent nos avancées pédagogiques et éthiques.' : 'Distinguished medals and prizes honoring our sensory-inclusive pedagogies and governance.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200'
    },
    partners: {
      title: language === 'kh' ? 'ដៃគូសហការ និងម្ចាស់ជំនួយ' : language === 'fr' ? 'Nos Partenaires Solidaires' : 'Our Valued Partners',
      subtitle: language === 'kh' ? 'កសាងអនាគតតាមរយៈកិច្ចសហការ និងការគាំទ្រប្រកបដោយនិរន្តរភាព។' : language === 'fr' ? 'Co-construire l’avenir grâce à l’engagement de nos soutiens financiers et techniques.' : 'Building bright futures through highly co-operative corporate, NGO, and public frameworks.',
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1200'
    },
    transparency: {
      title: language === 'kh' ? 'តម្លាភាពហិរញ្ញវត្ថុ និងគណនេយ្យភាព' : language === 'fr' ? 'Transparence Financière & Comptes' : 'Transparency & Governance',
      subtitle: language === 'kh' ? 'ធានាថាជំនួយរបស់លោកអ្នកជិត ៩០% ត្រូវបានចំណាយដោយផ្ទាល់ទៅលើកុមារ។' : language === 'fr' ? 'La garantie d’une gestion rigoureuse, où plus de 87% des fonds soutiennent l’action terrain.' : 'Resting on certified independent audits to channel over 87% of all support directly to children.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200'
    }
  }[subTab] || {
    title: 'Who We Are',
    subtitle: 'Learn about Krousar Thmey',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200'
  };

  return (
    <div className="bg-brand-cream" id="who-we-are-container">
      {/* Editorial Header Banner */}
      <Hero 
        title={pageDetails.title} 
        subtitle={pageDetails.subtitle} 
        image={pageDetails.image} 
        category={language === 'kh' ? 'អំពីយើង' : language === 'fr' ? 'Qui Sommes-Nous' : 'Who We Are'}
      />

      {/* Main Dynamic Subpage Slot */}
      <div className="pb-16" id="who-content-slot">
        {renderContent()}
      </div>
    </div>
  );
}
