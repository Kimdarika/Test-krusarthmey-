import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Calendar, User, ArrowRight, X, Clock, Eye, Sparkles } from 'lucide-react';
import Hero from '../Hero';
import { newsArticles } from '../../data';
import { NewsArticle } from '../../types';

interface NewsPageProps {
  language: 'en' | 'kh' | 'fr';
}

export default function NewsPage({ language }: NewsPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  const categories = ['All', 'Press Release', 'Event', 'Impact Story', 'Announcement'];

  // Filter logic
  const filteredArticles = newsArticles.filter((article) => {
    const matchesCategory = activeCategory === 'All' || article.category === activeCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-brand-cream" id="news-page-container">
      {/* Hero Banner */}
      <Hero 
        title={language === 'kh' ? 'ព័ត៌មាន និងសកម្មភាពចុងក្រោយ' : language === 'fr' ? 'Actualités & Communiqués de Presse' : 'News & Press Releases'} 
        subtitle={language === 'kh' ? 'តាមដានសេចក្តីប្រកាសព័ត៌មាន ព្រឹត្តិការណ៍ និងរបាយការណ៍ផលប៉ះពាល់ការងាររបស់យើងនៅកម្ពុជា។' : language === 'fr' ? 'Suivez notre travail sur le terrain : annonces ministérielles, projets médicaux et récits d’impact.' : 'Follow our active field campaigns, ministerial updates, medical projects, and stories of hope.'} 
        image="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1200" 
        category={language === 'kh' ? 'ព័ត៌មាន' : language === 'fr' ? 'Actualités' : 'News'}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8" id="news-main-body">
        
        {/* Search & Filters Row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 bg-white p-5 rounded-2xl border border-brand-olive/5 shadow-sm">
          
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-brand-olive text-white border-brand-olive shadow-sm'
                    : 'bg-gray-50 text-gray-500 border-gray-100 hover:text-brand-charcoal hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Bar Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-3 w-4.5 h-4.5 text-gray-400" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-brand-olive focus:bg-white transition-colors"
            />
          </div>

        </div>

        {/* Articles Grid */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="articles-grid">
            <AnimatePresence mode="popLayout">
              {filteredArticles.map((art) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  key={art.id}
                  className="bg-white border border-brand-olive/5 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group cursor-pointer"
                  onClick={() => setSelectedArticle(art)}
                >
                  <div className="space-y-4">
                    <div className="relative h-48 overflow-hidden bg-gray-50">
                      <img 
                        src={art.imageUrl} 
                        alt={art.title} 
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 left-4 bg-brand-charcoal/85 backdrop-blur-md text-white font-mono font-bold text-[9px] uppercase tracking-wider px-3 py-1 rounded-md border border-white/5">
                        {art.category}
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center space-x-3 text-[10px] text-gray-400 font-mono">
                        <div className="flex items-center">
                          <Calendar className="w-3.5 h-3.5 mr-1" />
                          <span>{art.date}</span>
                        </div>
                        {art.readTime && (
                          <div className="flex items-center border-l border-gray-200 pl-3">
                            <Clock className="w-3.5 h-3.5 mr-1" />
                            <span>{art.readTime}</span>
                          </div>
                        )}
                      </div>

                      <h3 className="font-serif font-bold text-sm text-brand-charcoal group-hover:text-brand-olive transition-colors leading-snug">
                        {language === 'kh' && art.id === 'news-1' ? 'ជ័យជម្នះប្រវត្តិសាស្ត្រ៖ សាលារៀនពិសេសទាំង៥ ត្រូវបានផ្ទេរចូលសាលារដ្ឋទាំងស្រុង'
                          : language === 'kh' && art.id === 'news-2' ? 'ស្ពានតភ្ជាប់ភាពស្ងប់ស្ងាត់៖ សិក្ខាសាលាភាសាសញ្ញាកម្ពុជាឆ្នាំ២០២៤'
                          : language === 'kh' && art.id === 'news-3' ? 'របាំអប្សរាក្នុងពន្លឺ៖ សិស្សពិការភ្នែក និងគរថ្លង់សម្តែងយ៉ាងអស្ចារ្យនៅ Chaktomuk'
                          : language === 'kh' && art.id === 'news-4' ? 'ពង្រីកសកម្មភាព៖ ការពិនិត្យភ្នែកចល័តនៅខេត្តស្ទឹងត្រែង'
                          : language === 'fr' && art.id === 'news-1' ? 'Scolarité inclusive : Intégration historique de nos 5 écoles spéciales'
                          : language === 'fr' && art.id === 'news-2' ? 'Symposium national pour la Langue des Signes Cambodgienne'
                          : language === 'fr' && art.id === 'news-3' ? 'Succès triomphal au Théâtre Chaktomuk pour nos danseurs sourds'
                          : language === 'fr' && art.id === 'news-4' ? 'Dépistages visuels mobiles lancés en province de Stung Treng'
                          : art.title}
                      </h3>

                      <p className="text-xs text-gray-500 font-light leading-relaxed line-clamp-3">
                        {language === 'kh' && art.id === 'news-1' ? 'ក្រសួងអប់រំ យុវជន និងកីឡា និងអង្គការគ្រួសារថ្មី បានប្រារព្ធពិធីផ្ទេរសាលារៀនពិសេសសម្រាប់កុមារគរថ្លង់/ពិការភ្នែកជាផ្លូវការដើម្បីនិរន្តរភាព។'
                          : language === 'kh' && art.id === 'news-2' ? 'ភាសាវិទូ ថ្នាក់ដឹកនាំសហគមន៍គរថ្លង់ និងគ្រូបង្រៀនបានជួបជុំគ្នានៅសៀមរាប ដើម្បីអនុម័តសញ្ញាបច្ចេកទេស និងវិទ្យាសាស្ត្រថ្មីចំនួន ១៥០សញ្ញា។'
                          : language === 'kh' && art.id === 'news-3' ? 'សិស្សានុសិស្សចំនួន ៤៥នាក់ មកពីកម្មវិធីវប្បធម៌ បានសម្តែងយ៉ាងអស្ចារ្យជាមួយឧបករណ៍ភ្លេងបុរាណ និងរបាំអប្សរាដ៏ទន់ភ្លន់។'
                          : language === 'kh' && art.id === 'news-4' ? 'សហការជាមួយមូលនិធិ L’Occitane ក្រុមការងារយើងបានចុះទៅពិនិត្យភ្នែកសិស្សានុសិស្សជាង ១,២០០នាក់ និងចែកវ៉ែនតាដោយសេរី។'
                          : language === 'fr' && art.id === 'news-1' ? 'Une étape décisive franchie avec le transfert effectif de nos écoles spécialisées aux autorités de l’Éducation d’État.'
                          : language === 'fr' && art.id === 'news-2' ? 'Rassemblement linguistique clé à Siem Reap pour valider 150 nouveaux signes techniques pour le collège.'
                          : language === 'fr' && art.id === 'news-3' ? 'Les spectateurs ont salué l’orchestre traditionnel Mohori et les chorégraphies d’Apsara de nos jeunes aveugles.'
                          : language === 'fr' && art.id === 'news-4' ? 'Lancement d’une clinique mobile en partenariat avec la Fondation L’Occitane pour dépister les cataractes.'
                          : art.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0 border-t border-gray-50 mt-4">
                    <button className="inline-flex items-center text-xs font-bold text-brand-olive group-hover:text-brand-olive-dark transition-colors pt-4 cursor-pointer">
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1 transform group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="bg-white border border-gray-100 rounded-2xl p-12 text-center space-y-3">
            <Clock className="w-8 h-8 text-gray-400 mx-auto" />
            <p className="font-serif font-bold text-sm text-brand-charcoal">No articles found</p>
            <p className="text-xs text-gray-400">Try adjusting your search keywords or category filters.</p>
          </div>
        )}

      </div>

      {/* Article Read Modal overlay */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 bg-brand-charcoal/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl border border-brand-olive/25 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative"
              id="news-detailed-modal"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 z-20 bg-brand-charcoal/80 text-white hover:bg-brand-charcoal p-2 rounded-full cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Cover visual */}
              <div className="relative h-64 bg-gray-100">
                <img src={selectedArticle.imageUrl} alt={selectedArticle.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                  <span className="bg-brand-olive text-white font-mono font-bold text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-md">
                    {selectedArticle.category}
                  </span>
                  <h3 className="font-serif font-bold text-lg sm:text-xl">
                    {language === 'kh' && selectedArticle.id === 'news-1' ? 'ជ័យជម្នះប្រវត្តិសាស្ត្រ៖ សាលារៀនពិសេសទាំង៥ ត្រូវបានផ្ទេរចូលសាលារដ្ឋទាំងស្រុង'
                      : language === 'kh' && selectedArticle.id === 'news-2' ? 'ស្ពានតភ្ជាប់ភាពស្ងប់ស្ងាត់៖ សិក្ខាសាលាភាសាសញ្ញាកម្ពុជាឆ្នាំ២០២៤'
                      : language === 'kh' && selectedArticle.id === 'news-3' ? 'របាំអប្សរាក្នុងពន្លឺ៖ សិស្សពិការភ្នែក និងគរថ្លង់សម្តែងយ៉ាងអស្ចារ្យនៅ Chaktomuk'
                      : language === 'kh' && selectedArticle.id === 'news-4' ? 'ពង្រីកសកម្មភាព៖ ការពិនិត្យភ្នែកចល័តនៅខេត្តស្ទឹងត្រែង'
                      : language === 'fr' && selectedArticle.id === 'news-1' ? 'Scolarité inclusive : Intégration historique de nos 5 écoles spéciales'
                      : language === 'fr' && selectedArticle.id === 'news-2' ? 'Symposium national pour la Langue des Signes Cambodgienne'
                      : language === 'fr' && selectedArticle.id === 'news-3' ? 'Succès triomphal au Théâtre Chaktomuk pour nos danseurs sourds'
                      : language === 'fr' && selectedArticle.id === 'news-4' ? 'Dépistages visuels mobiles lancés en province de Stung Treng'
                      : selectedArticle.title}
                  </h3>
                </div>
              </div>

              {/* Content body */}
              <div className="p-6 sm:p-8 space-y-6 text-xs text-gray-700">
                <div className="flex flex-wrap items-center gap-6 text-gray-400 font-mono pb-4 border-b border-gray-100">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1.5" />
                    <span>{selectedArticle.date}</span>
                  </div>
                  {selectedArticle.author && (
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-1.5" />
                      <span>{selectedArticle.author}</span>
                    </div>
                  )}
                  {selectedArticle.readTime && (
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1.5" />
                      <span>{selectedArticle.readTime}</span>
                    </div>
                  )}
                </div>

                <div className="leading-relaxed font-light space-y-4 text-gray-600 sm:text-sm">
                  {/* Since content is long, let's map standard content or translations */}
                  <p className="font-medium text-brand-charcoal italic">
                    {language === 'kh' && selectedArticle.id === 'news-1' ? 'ភ្នំពេញ – ក្នុងនាមជាជំហានប្រវត្តិសាស្ត្រមួយ អង្គការគ្រួសារថ្មី និងក្រសួងអប់រំ បានបញ្ចប់ការផ្ទេរការគ្រប់គ្រងជាស្ថាពរ។'
                      : language === 'kh' && selectedArticle.id === 'news-2' ? 'សៀមរាប – ភាសាវិទូ និងថ្នាក់ដឹកនាំគរថ្លង់ បានបញ្ចប់សិក្ខាសាលាដោយជោគជ័យក្នុងការអនុម័តពាក្យបច្ចេកវិទ្យាថ្មីៗ។'
                      : language === 'kh' && selectedArticle.id === 'news-3' ? 'ភ្នំពេញ – សាលមហោស្រពចតុមុខបានផ្ទុះឡើងនូវសំឡេងទះដៃយ៉ាងខ្លាំងក្លា ខណៈដែលសិស្សរបស់យើងសម្តែងរបាំបុរាណយ៉ាងប៉ិនប្រសប់។'
                      : language === 'kh' && selectedArticle.id === 'news-4' ? 'ស្ទឹងត្រែង – ក្រុមគ្រូពេទ្យចល័តរបស់យើង រួមគ្នាជាមួយដៃគូ បានចុះធ្វើរោគវិនិច្ឆ័យបញ្ហាភ្នែកដល់សិស្សជាច្រើនរយនាក់។'
                      : selectedArticle.content.split(' – ')[0] + ' – '}
                  </p>
                  <p>
                    {language === 'kh' && selectedArticle.id === 'news-1' ? 'កម្មវិធីអប់រំពិសេសរបស់គ្រួសារថ្មី ដែលបានចាប់ផ្តើមតាំងពីទសវត្សរ៍ឆ្នាំ១៩៩០ ឥឡូវនេះត្រូវបានបញ្ចូលទៅក្រោមក្របខ័ណ្ឌថ្នាក់ជាតិ។ គ្រូបង្រៀនទាំងអស់ចំនួន ២៥០នាក់ ត្រូវបានប្រឡងបញ្ចូលជាមន្ត្រីរាជការពេញសិទ្ធិរបស់រដ្ឋ។ នេះធានាថាកុមារគរថ្លង់ និងពិការភ្នែកជំនាន់ក្រោយ នឹងមានសាលារៀនរដ្ឋរៀនរហូតទៅដោយមាននិរន្តរភាពហិរញ្ញវត្ថុពីរាជរដ្ឋាភិបាលកម្ពុជា។'
                      : language === 'kh' && selectedArticle.id === 'news-2' ? 'សញ្ញាថ្មីទាំង ១៥០នេះ ត្រូវបានរចនាឡើង ដើម្បីដោះស្រាយបញ្ហាវាក្យសព្ទព័ត៌មានវិទ្យា និងរូបវិទ្យា/គីមីវិទ្យាកម្រិតវិទ្យាល័យ ដែលពីមុនមកគ្មានសញ្ញាតំណាងទាល់តែសោះ។ គណៈកម្មាធិការបានដំណើរការជាច្រើនខែ ដើម្បីប្រាកដថាសញ្ញានីមួយៗមានលក្ខណៈសាមញ្ញ ងាយស្រួលយល់ និងស្របតាមវេយ្យាករណ៍ភាសាសញ្ញាកម្ពុជា។'
                      : language === 'kh' && selectedArticle.id === 'news-3' ? 'ការសម្តែងរបាំអប្សរាដោយសិស្សគរថ្លង់ គឺជាភាពអស្ចារ្យបំផុត ព្រោះសិស្សមិនអាចឮសំឡេងភ្លេងឡើយ។ ពួកគេរាំដោយសម្លឹងមើលសញ្ញាដៃពីគ្រូបង្ហាត់នៅខាងក្រោមឆាក និងការចងចាំចង្វាក់រំញ័រស្គរពីកម្រាលឥដ្ឋ។ នេះបង្ហាញយ៉ាងច្បាស់ថា ពិការភាពមិនមែនជាឧបសគ្គដល់ការបញ្ចេញទេពកោសល្យ និងការថែរក្សាវប្បធម៌ដូនតាឡើយ។'
                      : language === 'kh' && selectedArticle.id === 'news-4' ? 'យុទ្ធនាការនេះបានផ្តល់នូវវ៉ែនតាការពារ និងជំនួយវះកាត់ភ្នែកឡើងបាយដល់សិស្សានុសិស្សងាយរងគ្រោះបំផុត។ សិស្សខ្លះដែលធ្លាប់តែអង្គុយក្រោយថ្នាក់មើលក្តារខៀនមិនច្បាស់ ឥឡូវនេះអាចអាន និងសរសេរបានយ៉ាងងាយស្រួល ដែលនេះបានផ្លាស់ប្តូរអនាគតសិក្សារបស់ពួកគេទាំងស្រុង។'
                      : selectedArticle.content.substring(selectedArticle.content.indexOf(' – ') + 3)}
                  </p>
                </div>

                <div className="pt-6 border-t border-gray-100 flex justify-between items-center text-[10px] text-gray-400 font-mono">
                  <span>Category: {selectedArticle.category}</span>
                  <span>ID: {selectedArticle.id}</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
