import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Download, Image, Film, Sparkles, Smartphone, ArrowRight, Play, Eye, BookOpen, Volume2, HelpCircle } from 'lucide-react';
import { SubTab } from '../../types';
import Hero from '../Hero';
import { annualReports, mediaAssets } from '../../data';

interface ResourcesPageProps {
  subTab: SubTab;
  language: 'en' | 'kh' | 'fr';
}

export default function ResourcesPage({ subTab, language }: ResourcesPageProps) {
  const [mediaFilter, setMediaFilter] = useState<'All' | 'Image' | 'PDF Press Kit'>('All');
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  // Tablet Emulator states for Words and Pictures App
  const [selectedKhmerLetter, setSelectedKhmerLetter] = useState<string>('ក');

  const khmerAlphabetWords = [
    { letter: 'ក', phonetic: 'Ka', word: 'កូន', meaning: 'Child (Koun)', signDesc: 'Place hand flat near chest, palm facing down, and raise it slightly to mimic measuring a child’s height.', illustration: '👶' },
    { letter: 'ខ', phonetic: 'Kha', word: 'ខ្យល់', meaning: 'Wind (Khyol)', signDesc: 'Raise both hands with fingers spread wide, and wave them gently side-to-side like a breeze.', illustration: '💨' },
    { letter: 'ស', phonetic: 'Sa', word: 'សាលា', meaning: 'School (Sala)', signDesc: 'Press both palms together in a traditional greeting (Sampeah) near the chest, then open them like a book.', illustration: '🏫' },
    { letter: 'ផ', phonetic: 'Pha', word: 'ផ្ទះ', meaning: 'Home (Pteah)', signDesc: 'Touch fingertips of both hands together at an angle above the head, forming a pitched triangular roof.', illustration: '🏠' },
    { letter: 'សិ', phonetic: 'Sei', word: 'សិល្បៈ', meaning: 'Art / Dance (Selapak)', signDesc: 'Hold hand upward, curve fingers gracefully to mimic an Apsara dancer gesture, and rotate the wrist slowly.', illustration: '💃' },
  ];

  const currentWordDetails = khmerAlphabetWords.find(w => w.letter === selectedKhmerLetter) || khmerAlphabetWords[0];

  const labels = {
    reportsTitle: { en: 'Annual Activity & Audit Reports', kh: 'របាយការណ៍សកម្មភាព និងសវនកម្មប្រចាំឆ្នាំ', fr: 'Rapports d’Activité & d’Audit' },
    reportsSub: { en: 'Transparent documentation audited by Baker Tilly.', kh: 'ឯកសារតម្លាភាពសវនកម្មដោយក្រុមហ៊ុន Baker Tilly។', fr: 'Rapports officiels de gestion et rapports d’audits Baker Tilly.' },
    mediaTitle: { en: 'Media Gallery & Press Assets', kh: 'បណ្តុំរូបភាព និងធនធានព័ត៌មាន', fr: 'Médiathèque & Communiqués' },
    emulatorTitle: { en: 'Words & Pictures Educational App', kh: 'កម្មវិធីសិក្សា "ពាក្យ និងរូបភាព"', fr: 'Application Éducative Mots & Images' },
    emulatorSub: { en: 'Interactive simulation of the software used in our sensory-inclusive classrooms to teach Khmer vocabulary and sign symbols.', kh: 'ការសាកល្បងកម្មវិធីអប់រំដែលប្រើក្នុងថ្នាក់រៀនសាលាពិសេស ដើម្បីបង្រៀនអក្សរ និងភាសាសញ្ញាកម្ពុជា។', fr: 'Testez l’émulateur interactif conçu pour enseigner le khmer écrit et signé aux enfants sourds.' }
  };

  const getLabel = (key: keyof typeof labels) => labels[key][language] || labels[key]['en'];

  const filteredMedia = mediaFilter === 'All' 
    ? mediaAssets 
    : mediaAssets.filter(m => m.type === mediaFilter);

  // Render Subpages dynamically
  const renderResourcesContent = () => {
    switch (subTab) {
      
      // SUBPAGE 1: Annual Reports
      case 'reports':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-10"
            id="res-reports"
          >
            <div className="text-center max-w-2xl mx-auto">
              <h3 className="font-serif font-bold text-2xl text-brand-charcoal mb-3">
                {getLabel('reportsTitle')}
              </h3>
              <p className="text-xs text-gray-500 font-light">
                {getLabel('reportsSub')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {annualReports.map((rep, idx) => (
                <div key={idx} className="bg-white border border-brand-olive/10 rounded-2xl p-6 hover:shadow-md hover:border-brand-olive/30 transition-all flex justify-between items-center group">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-olive-light flex items-center justify-center text-brand-olive group-hover:bg-brand-olive group-hover:text-white transition-colors">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <span className="bg-brand-olive-light/60 text-brand-olive font-mono font-bold text-[10px] px-2 py-0.5 rounded-md">
                        {rep.year}
                      </span>
                      <h4 className="font-serif font-bold text-sm text-brand-charcoal leading-snug">
                        {rep.title}
                      </h4>
                      <p className="text-[10px] text-gray-400 font-mono">Size: {rep.size}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => alert(`Beginning download of Krousar Thmey ${rep.year} report (Simulated).`)}
                    className="p-3 bg-gray-50 hover:bg-brand-olive hover:text-white rounded-xl text-gray-500 transition-colors cursor-pointer border border-gray-100"
                    title="Download Report PDF"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        );

      // SUBPAGE 2: Media Gallery & Press Assets
      case 'media':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10"
            id="res-media"
          >
            <div className="text-center max-w-2xl mx-auto">
              <h3 className="font-serif font-bold text-2xl text-brand-charcoal mb-3">
                {getLabel('mediaTitle')}
              </h3>
            </div>

            {/* Filter Pills */}
            <div className="flex justify-center space-x-3 mb-8">
              {(['All', 'Image', 'PDF Press Kit'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setMediaFilter(filter)}
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition-all border cursor-pointer ${
                    mediaFilter === filter
                      ? 'bg-brand-olive text-white border-brand-olive shadow-sm'
                      : 'bg-white text-gray-500 border-gray-200 hover:text-brand-charcoal hover:bg-gray-50'
                  }`}
                >
                  {filter === 'PDF Press Kit' ? 'Press Kits' : filter === 'Image' ? 'Photos' : 'All Media'}
                </button>
              ))}
            </div>

            {/* Media Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredMedia.map((asset, idx) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    key={idx}
                    className="bg-white border border-brand-olive/5 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="relative h-48 bg-gray-50 overflow-hidden">
                        {asset.type === 'Image' ? (
                          <>
                            <img 
                              src={asset.url} 
                              alt={asset.title} 
                              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                              referrerPolicy="no-referrer"
                            />
                            <button 
                              onClick={() => setSelectedPhoto(asset.url)}
                              className="absolute inset-0 bg-brand-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
                            >
                              <Play className="w-10 h-10 text-white stroke-1" />
                            </button>
                          </>
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-brand-olive-light/30">
                            <FileText className="w-12 h-12 text-brand-olive" />
                          </div>
                        )}
                      </div>
                      <div className="p-5 space-y-1">
                        <span className="inline-block text-[9px] font-mono font-bold bg-brand-olive-light text-brand-olive px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                          {asset.type}
                        </span>
                        <h4 className="font-serif font-bold text-xs text-brand-charcoal">
                          {language === 'kh' && idx === 0 ? 'ថ្នាក់រៀនសាលាពិសេស'
                            : language === 'kh' && idx === 1 ? 'ឧបករណ៍ភ្លេងរនាតបុរាណ'
                            : language === 'kh' && idx === 2 ? 'វង់ភ្លេងពិណពាទ្យ និងតន្ត្រីខ្មែរ'
                            : language === 'kh' && idx === 3 ? 'ការព្យាបាលដោយចម្លាក់ដីឥដ្ឋ'
                            : language === 'kh' && idx === 4 ? 'យុទ្ធនាការពិនិត្យភ្នែកចល័ត'
                            : language === 'kh' && idx === 5 ? 'កញ្ចប់ធនធានព័ត៌មាន (២០២៤)'
                            : language === 'fr' && idx === 0 ? 'Classe d’écoles spécialisées'
                            : language === 'fr' && idx === 1 ? 'Atelier d’apprentissage du Roneat'
                            : language === 'fr' && idx === 2 ? 'Représentation de l’orchestre Pinpeat'
                            : language === 'fr' && idx === 3 ? 'Atelier d’argile et de poterie thérapeutique'
                            : language === 'fr' && idx === 4 ? 'Campagne de dépistage mobile dans les provinces'
                            : language === 'fr' && idx === 5 ? 'Kit Presse et logos officiels (2024)'
                            : asset.title}
                        </h4>
                      </div>
                    </div>
                    {asset.type !== 'Image' && (
                      <div className="p-5 pt-0">
                        <button 
                          onClick={() => alert('Downloading official Press Kit ZIP archive (Simulated).')}
                          className="w-full bg-brand-olive hover:bg-brand-olive-dark text-white text-[10px] font-bold py-2 rounded-xl transition-all shadow-sm cursor-pointer"
                        >
                          Download Press Kit
                        </button>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Photo Magnify Modal */}
            <AnimatePresence>
              {selectedPhoto && (
                <div 
                  className="fixed inset-0 bg-brand-charcoal/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 cursor-pointer"
                  onClick={() => setSelectedPhoto(null)}
                >
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl shadow-2xl relative"
                  >
                    <img src={selectedPhoto} alt="Magnified Media" className="w-full h-auto object-contain max-h-[85vh]" referrerPolicy="no-referrer" />
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        );

      // SUBPAGE 3: Words and Pictures application Details & EMULATOR
      case 'words-pictures':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16"
            id="res-words-pics"
          >
            {/* Presentation Section */}
            <div className="bg-white border border-brand-olive/10 rounded-2xl p-8 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-4">
                <span className="inline-flex items-center space-x-1.5 bg-brand-olive-light text-brand-olive font-mono font-bold text-[9px] px-3 py-1 rounded-full uppercase tracking-wider">
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Educational Software Suite</span>
                </span>
                <h3 className="font-serif font-bold text-2xl text-brand-charcoal">
                  {getLabel('emulatorTitle')}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                  Developed in-house by Krousar Thmey’s digital committee, the **Words & Pictures App** is a specialized interactive learning system used on classroom tablets. It bridges written Khmer letters, phonetic guides, and standardized sign language symbols, allowing sensory-impaired youngsters to acquire language in a fast, visual, and highly playful manner.
                </p>
                <div className="pt-4 flex flex-wrap gap-4">
                  <div className="flex items-center space-x-2 text-xs font-semibold text-brand-olive">
                    <BookOpen className="w-4 h-4" />
                    <span>3,000+ Sign Diagrams</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs font-semibold text-brand-olive">
                    <Volume2 className="w-4 h-4" />
                    <span>Real Voice Guides</span>
                  </div>
                </div>
              </div>

              {/* Graphic Mockup / Illustration of tablet */}
              <div className="bg-brand-charcoal rounded-3xl p-4 sm:p-6 shadow-2xl relative border border-white/10 max-w-sm mx-auto w-full">
                {/* Speaker indicator */}
                <div className="w-12 h-1 bg-gray-700 rounded-full mx-auto mb-4" />
                <div className="bg-brand-cream rounded-2xl aspect-[3/4] p-4 flex flex-col justify-between overflow-hidden relative">
                  {/* Internal simulation mockup representation */}
                  <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono border-b border-gray-100 pb-2">
                    <span>KT Words app v1.4</span>
                    <span>Classroom 02</span>
                  </div>

                  <div className="my-auto space-y-4 text-center">
                    <span className="block text-6xl font-serif font-extrabold text-brand-olive animate-pulse">ក</span>
                    <div className="space-y-1">
                      <span className="block font-bold text-lg text-brand-charcoal">កូន (Child)</span>
                      <span className="text-[10px] text-brand-ochre font-mono font-extrabold">PHONETIC: Koun</span>
                    </div>
                    <div className="bg-brand-olive-light/50 border border-brand-olive-light rounded-xl p-3 text-left">
                      <span className="block text-[10px] font-bold text-brand-charcoal uppercase tracking-wider mb-1">Sign symbol desc:</span>
                      <p className="text-[10px] text-gray-500 leading-relaxed font-light">
                        Hold flat hand near chest, face down, and raise it slightly to measure height.
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-gray-400 border-t border-gray-100 pt-2.5">
                    <span>👶 Word: Child</span>
                    <Volume2 className="w-4 h-4 text-brand-olive animate-ping" />
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive EMULATOR Tablet Simulator Widget */}
            <div className="bg-white border border-brand-olive/10 rounded-2xl p-6 sm:p-10 shadow-sm space-y-8" id="sensory-tablet-emulator">
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <h3 className="font-serif font-bold text-xl text-brand-charcoal">
                  Sensory Learning Emulator Tablet
                </h3>
                <p className="text-xs text-gray-500 font-light">
                  {getLabel('emulatorSub')}
                </p>
              </div>

              {/* Tablet Frame Layout */}
              <div className="bg-brand-charcoal border-4 border-gray-800 rounded-3xl p-6 shadow-xl max-w-4xl mx-auto">
                <div className="bg-brand-cream rounded-2xl p-6 grid grid-cols-1 lg:grid-cols-3 gap-8 min-h-[22rem]">
                  
                  {/* Left Column: Consonants Picker Buttons */}
                  <div className="space-y-3 lg:border-r lg:border-gray-200 lg:pr-6">
                    <span className="block text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest mb-3 text-center lg:text-left">
                      Select Khmer Consonant
                    </span>
                    <div className="grid grid-cols-5 gap-2">
                      {khmerAlphabetWords.map((wordObj) => (
                        <button
                          key={wordObj.letter}
                          onClick={() => setSelectedKhmerLetter(wordObj.letter)}
                          className={`aspect-square rounded-xl text-lg font-bold flex items-center justify-center transition-all cursor-pointer border ${
                            selectedKhmerLetter === wordObj.letter
                              ? 'bg-brand-olive text-white border-brand-olive shadow-sm scale-105'
                              : 'bg-white text-gray-600 border-gray-200 hover:bg-brand-olive-light/30'
                          }`}
                        >
                          {wordObj.letter}
                        </button>
                      ))}
                    </div>

                    <div className="bg-white/60 border border-gray-100 rounded-xl p-3 text-[10px] text-gray-500 leading-relaxed font-light mt-4 flex items-start space-x-1.5">
                      <HelpCircle className="w-4 h-4 text-brand-olive shrink-0 mt-0.5" />
                      <span>Classroom instructors tap these letters in sequence to guide deaf children to match shapes and phonetics.</span>
                    </div>
                  </div>

                  {/* Right Column (2 spans): Active Letter/Word Visualizer View */}
                  <div className="lg:col-span-2 flex flex-col justify-between space-y-6">
                    <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-4 pb-4 border-b border-gray-200 text-center sm:text-left">
                      <div>
                        <span className="text-[10px] font-mono font-bold text-gray-400 uppercase">ACTIVE CONSONANT SHAPE</span>
                        <div className="flex items-baseline justify-center sm:justify-start space-x-3 mt-1">
                          <span className="text-4xl font-serif font-extrabold text-brand-olive">{currentWordDetails.letter}</span>
                          <span className="text-xs text-brand-ochre font-mono">PHONETIC: [{currentWordDetails.phonetic}]</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => alert(`Simulating speech synthesis pronunciation of "${currentWordDetails.word}"`)}
                        className="flex items-center space-x-2 bg-brand-olive hover:bg-brand-olive-dark text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>Listen Pronunciation</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-auto items-center">
                      <div className="text-center sm:text-left space-y-2">
                        <span className="text-[10px] font-mono font-bold text-gray-400 uppercase block">Illustrated Vocabulary word</span>
                        <div className="flex items-center justify-center sm:justify-start space-x-3">
                          <span className="text-5xl">{currentWordDetails.illustration}</span>
                          <div>
                            <span className="block text-lg font-serif font-extrabold text-brand-charcoal">{currentWordDetails.word}</span>
                            <span className="block text-xs text-gray-500 font-light">{currentWordDetails.meaning}</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white border border-gray-100 rounded-xl p-4.5 space-y-2">
                        <span className="inline-block text-[9px] font-mono font-bold bg-brand-ochre/10 text-brand-ochre px-2 py-0.5 rounded uppercase tracking-wider">
                          Cambodian Sign Symbol
                        </span>
                        <p className="text-[11px] text-gray-600 leading-relaxed font-light">
                          {currentWordDetails.signDesc}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono pt-4 border-t border-gray-100">
                      <span>KT Sensory System integration</span>
                      <span className="text-brand-olive font-bold">Standardized Sign committee approved</span>
                    </div>

                  </div>

                </div>
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  // Titles and backgrounds
  const pageDetails = {
    'reports': {
      title: language === 'kh' ? 'របាយការណ៍ហិរញ្ញវត្ថុ និងសកម្មភាពប្រចាំឆ្នាំ' : language === 'fr' ? 'Rapports d’Activité & d’Audit' : 'Annual Activity & Audit Reports',
      subtitle: language === 'kh' ? 'តម្លាភាព និងអភិបាលកិច្ចដែលត្រូវបានសវនកម្មដោយក្រុមហ៊ុន Baker Tilly។' : language === 'fr' ? 'Consultez en toute transparence nos bilans de gestion et audits Baker Tilly.' : 'A transparent registry of our activities and financial audits, executed by Baker Tilly.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200'
    },
    'media': {
      title: language === 'kh' ? 'បណ្តុំរូបភាព និងធនធានព័ត៌មានប្រចាំឆ្នាំ' : language === 'fr' ? 'Médiathèque, Photos & Kit de Presse' : 'Media Gallery & Press Assets',
      subtitle: language === 'kh' ? 'កញ្ចប់រូបភាពថ្នាក់រៀន វង់ភ្លេងតន្ត្រីខ្មែរ និងសកម្មភាពសុខុមាលភាពកុមារ។' : language === 'fr' ? 'Retrouvez nos photographies de terrain, vidéos d’impact et communiqués.' : 'Browse high-quality photographs, field recordings, and download official press packs.',
      image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200'
    },
    'words-pictures': {
      title: language === 'kh' ? 'កម្មវិធីអប់រំ "ពាក្យ និងរូបភាព" (Words & Pictures App)' : language === 'fr' ? 'App Éducative « Mots & Images »' : 'Words & Pictures Application',
      subtitle: language === 'kh' ? 'កម្មវិធីពិសេសដែលត្រូវបានរចនាឡើង ដើម្បីបង្រៀនអក្សរ និងភាសាសញ្ញាកម្ពុជា។' : language === 'fr' ? 'Découvrez notre application d’éveil sensoriel pour l’acquisition rapide du khmer.' : 'Explore the sensory learning software created to teach deaf children written Khmer and signs.',
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200'
    }
  }[subTab] || {
    title: 'Resources',
    subtitle: 'Learn about Krousar Thmey publications and systems',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200'
  };

  return (
    <div className="bg-brand-cream" id="resources-container">
      {/* Hero Header */}
      <Hero 
        title={pageDetails.title} 
        subtitle={pageDetails.subtitle} 
        image={pageDetails.image} 
        category={language === 'kh' ? 'ឯកសារយោង' : language === 'fr' ? 'Ressources' : 'Resources'}
      />

      {/* Content Slot */}
      <div className="pb-16" id="resources-content-slot">
        {renderResourcesContent()}
      </div>
    </div>
  );
}
