import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Handshake, Heart, Briefcase, BookOpen, UserPlus, CheckCircle, Upload, ShoppingCart, ShoppingBag, X } from 'lucide-react';
import { SubTab } from '../../types';
import Hero from '../Hero';
import { volunteerOpportunities, booksCatalog } from '../../data';

interface GetInvolvedProps {
  subTab: SubTab;
  language: 'en' | 'kh' | 'fr';
}

export default function GetInvolved({ subTab, language }: GetInvolvedProps) {
  
  // States for interactive forms
  const [partnerFormSubmitted, setPartnerFormSubmitted] = useState(false);
  const [partnerData, setPartnerData] = useState({ company: '', contactName: '', email: '', phone: '', proposal: '', type: 'Corporate' });

  const [volunteerSubmitted, setVolunteerSubmitted] = useState(false);
  const [volunteerForm, setVolunteerForm] = useState({ name: '', email: '', path: 'Skills Transfer in Cambodia', skills: '', message: '', resumeName: '' });

  const [jobAppliedFor, setJobAppliedFor] = useState<string | null>(null);
  const [jobFormSubmitted, setJobFormSubmitted] = useState(false);

  const [activeBook, setActiveBook] = useState<any | null>(null);
  const [bookQuantity, setBookQuantity] = useState(1);
  const [bookOrderLanguage, setBookOrderLanguage] = useState('English');
  const [bookOrderSubmitted, setBookOrderSubmitted] = useState(false);

  // Labels
  const labels = {
    partnersTitle: { en: 'Our Partnership Philosophy', kh: 'ទស្សនវិជ្ជាភាពជាដៃគូរបស់យើង', fr: 'Notre Philosophie de Partenariat' },
    sectorsTitle: { en: 'Who We Work With', kh: 'អ្នកដែលយើងសហការជាមួយ', fr: 'Avec Qui Nous Travaillons' },
    formTitle: { en: 'Initiate a Partnership', kh: 'ចាប់ផ្តើមភាពជាដៃគូ', fr: 'Devenir Partenaire' },
    volTitle: { en: 'Make an Impact Where You Are', kh: 'ចូលរួមជួយក្នុងកម្រិតសមត្ថភាពរបស់អ្នក', fr: 'Engager Vos Compétences' },
    jobsTitle: { en: 'Current Vacancies & Openings', kh: 'ឱកាសការងារបច្ចុប្បន្ន', fr: 'Postes Disponibles' },
    booksTitle: { en: 'Charity Book Store', kh: 'ហាងលក់សៀវភៅសប្បុរសធម៌', fr: 'Livres en Vente Solidaire' },
    bookDesc: { en: '100% of proceeds from these books directly fund our child welfare and deaf-blind schools in Cambodia.', kh: '១០០% នៃប្រាក់ចំណេញពីការលក់សៀវភៅ គឺចូលទៅគាំទ្រសាលាពិសេស និងមជ្ឈមណ្ឌលកុមារទាំងអស់។', fr: '100% du prix d’achat finance nos écoles spéciales et centres de réintégration familiale.' }
  };

  const getLabel = (key: keyof typeof labels) => labels[key][language] || labels[key]['en'];

  // Handlers
  const handlePartnerSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (partnerData.company && partnerData.email) {
      setPartnerFormSubmitted(true);
    }
  };

  const handleVolunteerSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (volunteerForm.name && volunteerForm.email) {
      setVolunteerSubmitted(true);
    }
  };

  const handleJobApply = (e: FormEvent) => {
    e.preventDefault();
    setJobFormSubmitted(true);
    setTimeout(() => {
      setJobAppliedFor(null);
      setJobFormSubmitted(false);
    }, 2500);
  };

  const handleBookOrder = (e: FormEvent) => {
    e.preventDefault();
    setBookOrderSubmitted(true);
  };

  const closeBookModal = () => {
    setActiveBook(null);
    setBookQuantity(1);
    setBookOrderSubmitted(false);
  };

  // Render subtabs dynamically
  const renderInvolvedContent = () => {
    switch (subTab) {
      
      // SUBPAGE 1: Become a Partner Form
      case 'become-partner':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-16 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
            id="inv-partner"
          >
            {/* Philosophy Grids */}
            <div className="space-y-8">
              <h3 className="font-serif font-bold text-2xl text-brand-charcoal text-center">
                {getLabel('partnersTitle')}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { title: { en: 'Mutual Trust', kh: 'ជំនឿទុកចិត្ត', fr: 'Confiance Mutuelle' }, text: { en: 'We establish transparency in reportings and clear co-operative objectives.', kh: 'យើងបង្កើតតម្លាភាពក្នុងការរាយការណ៍ និងគោលដៅរួមច្បាស់លាស់។', fr: 'Nous offrons des rapports transparents et des indicateurs d’impact rigoureux.' } },
                  { title: { en: 'Deep Respect', kh: 'ការគោរពដ៏ជ្រាលជ្រៅ', fr: 'Respect Mutuel' }, text: { en: 'Respecting the autonomy of local communities and sovereign policies.', kh: 'គោរពស្វ័យភាពនៃសហគមន៍មូលដ្ឋាន និងគោលនយោបាយរដ្ឋ។', fr: 'Nous respectons la souveraineté locale et la culture des communautés.' } },
                  { title: { en: 'Co-construction', kh: 'ការរួមគ្នាស្ថាបនា', fr: 'Co-construction' }, text: { en: 'Projects are designed together to achieve maximum, tailored efficiency.', kh: 'គម្រោងនានាត្រូវបានបង្កើតឡើងរួមគ្នា ដើម្បីប្រសិទ្ធភាពខ្ពស់បំផុត។', fr: 'Les solutions terrain sont conçues main dans la main avec nos partenaires.' } },
                  { title: { en: 'Equality', kh: 'សមភាព', fr: 'Égalité' }, text: { en: 'Working side-by-side as equal partners regardless of financial size.', kh: 'ធ្វើការរួមគ្នាដោយស្មើភាព ដោយមិនគិតពីទំហំហិរញ្ញវត្ថុ។', fr: 'Nous collaborons d’égal à égal pour assurer l’émancipation durable.' } }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white border border-gray-100 rounded-xl p-6 space-y-2">
                    <span className="text-brand-olive font-mono font-bold text-xs block uppercase">Value 0{idx + 1}</span>
                    <h4 className="font-serif font-bold text-sm text-brand-charcoal">{item.title[language]}</h4>
                    <p className="text-[11px] text-gray-500 font-light leading-relaxed">{item.text[language]}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Who we work with */}
            <div className="bg-white border border-brand-olive/10 rounded-2xl p-8 sm:p-10 shadow-sm space-y-8">
              <h3 className="font-serif font-bold text-xl text-brand-charcoal text-center">
                {getLabel('sectorsTitle')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                {[
                  { title: { en: 'Companies & Foundations', kh: 'ក្រុមហ៊ុន និងមូលនិធិសហគ្រាស', fr: 'Entreprises & Fondations' }, text: { en: 'Corporate Social Responsibility (CSR) and tailored fund allocations.', kh: 'ទំនួលខុសត្រូវសង្គមរបស់ក្រុមហ៊ុន និងការឧបត្ថម្ភគម្រោង។', fr: 'Sponsoriser des cliniques de dépistage, de l’achat de matériel scolaire spécial.' } },
                  { title: { en: 'Associative Sector', kh: 'សមាគម និងបណ្តាញស៊ីវិល', fr: 'Secteur Associatif' }, text: { en: 'Sharing know-hows, exchange frameworks, and research circles.', kh: 'ចែករំលែកចំណេះដឹង និងបណ្តាញស្រាវជ្រាវផ្សេងៗ។', fr: 'Échanger des bonnes pratiques éducatives, thérapies ou pédagogies.' } },
                  { title: { en: 'Educational Structures', kh: 'ស្ថាប័នអប់រំ និងសាលារៀន', fr: 'Établissements Scolaires' }, text: { en: 'Partnering with universities and colleges for internships and field research.', kh: 'សហការជាមួយសាកលវិទ្យាល័យសម្រាប់ការចុះកម្មសិក្សា។', fr: 'Échanges solidaires et stages d’étudiants spécialisés.' } },
                  { title: { en: 'Public Services', kh: 'សេវាសាធារណៈ និងរដ្ឋាភិបាល', fr: 'Services Publics & Ministères' }, text: { en: 'Direct coordination with MoEYS for national standard curricula.', kh: 'សហការផ្ទាល់ជាមួយក្រសួងអប់រំលើកម្មវិធីសិក្សាជាតិ។', fr: 'Collaboration étroite avec les autorités locales cambodgiennes.' } }
                ].map((sec, idx) => (
                  <div key={idx} className="space-y-2">
                    <h4 className="font-serif font-bold text-sm text-brand-olive">{sec.title[language]}</h4>
                    <p className="text-xs text-gray-500 font-light leading-relaxed">{sec.text[language]}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="max-w-2xl mx-auto bg-white border border-brand-olive/10 rounded-2xl shadow-sm p-8 sm:p-10 relative overflow-hidden">
              <div className="absolute top-0 left-0 h-1.5 w-full bg-brand-ochre" />
              <h3 className="font-serif font-bold text-lg text-brand-charcoal mb-6 text-center">
                {getLabel('formTitle')}
              </h3>

              <AnimatePresence mode="wait">
                {!partnerFormSubmitted ? (
                  <motion.form 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    exit={{ opacity: 0 }}
                    onSubmit={handlePartnerSubmit} 
                    className="space-y-6 text-xs"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <label className="font-semibold text-gray-700">Company / Organization Name *</label>
                        <input 
                          type="text" 
                          required 
                          value={partnerData.company} 
                          onChange={(e) => setPartnerData({ ...partnerData, company: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-olive" 
                          placeholder="Acme Corporation"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="font-semibold text-gray-700">Partnership Type</label>
                        <select 
                          value={partnerData.type}
                          onChange={(e) => setPartnerData({ ...partnerData, type: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-olive"
                        >
                          <option value="Corporate">Corporate Mécénat</option>
                          <option value="Foundation">Philanthropic Foundation</option>
                          <option value="Educational">Educational Partnership</option>
                          <option value="Governmental">Public Service Grant</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <label className="font-semibold text-gray-700">Primary Contact Name *</label>
                        <input 
                          type="text" 
                          required 
                          value={partnerData.contactName} 
                          onChange={(e) => setPartnerData({ ...partnerData, contactName: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-olive" 
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="font-semibold text-gray-700">Official Email *</label>
                        <input 
                          type="email" 
                          required 
                          value={partnerData.email} 
                          onChange={(e) => setPartnerData({ ...partnerData, email: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-olive" 
                          placeholder="partner@acme.com"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-semibold text-gray-700">Proposal & Collaboration Interests *</label>
                      <textarea 
                        rows={4} 
                        required
                        value={partnerData.proposal} 
                        onChange={(e) => setPartnerData({ ...partnerData, proposal: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-olive" 
                        placeholder="Please briefly outline your corporate partnership plans..."
                      />
                    </div>

                    <button 
                      type="submit" 
                      className="w-full bg-brand-olive hover:bg-brand-olive-dark text-white font-bold py-3.5 rounded-xl cursor-pointer shadow-md transition-colors text-xs uppercase tracking-wider"
                    >
                      Submit Partnership Request
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }} 
                    animate={{ opacity: 1, scale: 1 }} 
                    className="text-center py-10 space-y-4"
                  >
                    <CheckCircle className="w-12 h-12 text-brand-olive mx-auto" />
                    <h4 className="font-serif font-bold text-base text-brand-charcoal">
                      Thank You, {partnerData.contactName}!
                    </h4>
                    <p className="text-xs text-gray-500 leading-relaxed max-w-sm mx-auto">
                      Your inquiry on behalf of <strong>{partnerData.company}</strong> has been successfully received. Our partnership and fundraising coordinators will review your proposal and get in touch within 3 business days.
                    </p>
                    <button 
                      onClick={() => setPartnerFormSubmitted(false)}
                      className="text-xs font-bold text-brand-olive hover:underline cursor-pointer"
                    >
                      Send Another Request
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        );

      // SUBPAGE 2: Volunteer With Us Form
      case 'volunteer':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-16 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
            id="inv-volunteer"
          >
            {/* Pathways details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {volunteerOpportunities.pathways.map((path, idx) => (
                <div key={idx} className="bg-white border border-brand-olive/10 rounded-2xl p-8 hover:border-brand-olive/30 shadow-sm transition-all flex flex-col justify-between">
                  <div className="space-y-4">
                    <span className="bg-brand-olive-light text-brand-olive font-mono font-bold text-[10px] px-3 py-1 rounded-md uppercase tracking-wider">
                      Pathway 0{idx + 1}
                    </span>
                    <h4 className="font-serif font-bold text-lg text-brand-charcoal">{path.title}</h4>
                    <p className="text-xs text-brand-ochre font-mono font-bold">{path.duration}</p>
                    <p className="text-xs text-gray-600 font-light leading-relaxed">{path.description}</p>
                    <div className="pt-4 border-t border-gray-100">
                      <h5 className="font-bold text-[11px] text-gray-700 uppercase tracking-wider mb-2">Qualifications:</h5>
                      <p className="text-xs text-gray-500 font-light leading-relaxed">{path.requirements}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Volunteer Form */}
            <div className="max-w-2xl mx-auto bg-white border border-brand-olive/10 rounded-2xl shadow-sm p-8 sm:p-10 relative overflow-hidden">
              <div className="absolute top-0 left-0 h-1.5 w-full bg-brand-olive" />
              <h3 className="font-serif font-bold text-lg text-brand-charcoal mb-6 text-center">
                Volunteer Registration Form
              </h3>

              <AnimatePresence mode="wait">
                {!volunteerSubmitted ? (
                  <motion.form 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    exit={{ opacity: 0 }}
                    onSubmit={handleVolunteerSubmit} 
                    className="space-y-6 text-xs"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <label className="font-semibold text-gray-700">Full Name *</label>
                        <input 
                          type="text" 
                          required 
                          value={volunteerForm.name} 
                          onChange={(e) => setVolunteerForm({ ...volunteerForm, name: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-olive" 
                          placeholder="Marie Dupont"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="font-semibold text-gray-700">Email Address *</label>
                        <input 
                          type="email" 
                          required 
                          value={volunteerForm.email} 
                          onChange={(e) => setVolunteerForm({ ...volunteerForm, email: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-olive" 
                          placeholder="marie.dupont@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <label className="font-semibold text-gray-700">Preferred Volunteer Pathway</label>
                        <select 
                          value={volunteerForm.path}
                          onChange={(e) => setVolunteerForm({ ...volunteerForm, path: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-olive"
                        >
                          <option value="Skills Transfer in Cambodia">Skills Transfer in Cambodia</option>
                          <option value="International Branch Support">International Branch Support</option>
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="font-semibold text-gray-700">Specialization / Core Skill</label>
                        <input 
                          type="text" 
                          value={volunteerForm.skills} 
                          onChange={(e) => setVolunteerForm({ ...volunteerForm, skills: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-olive" 
                          placeholder="Special Ed, Speech Therapy, Translations"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-semibold text-gray-700">Cover Letter & Motivation Summary *</label>
                      <textarea 
                        rows={4} 
                        required
                        value={volunteerForm.message} 
                        onChange={(e) => setVolunteerForm({ ...volunteerForm, message: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-olive" 
                        placeholder="Please describe why you would like to volunteer with Krousar Thmey..."
                      />
                    </div>

                    {/* Mock Resume Upload dropzone */}
                    <div className="border-2 border-dashed border-gray-200 hover:border-brand-olive rounded-2xl p-6 text-center cursor-pointer transition-colors relative">
                      <input 
                        type="file" 
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setVolunteerForm({ ...volunteerForm, resumeName: file.name });
                          }
                        }}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <div className="space-y-2">
                        <Upload className="w-8 h-8 text-gray-400 mx-auto" />
                        <p className="font-semibold text-gray-600">
                          {volunteerForm.resumeName ? `Selected: ${volunteerForm.resumeName}` : 'Upload your CV / Resume'}
                        </p>
                        <p className="text-[10px] text-gray-400">Accepted formats: PDF, Word (Max 5MB)</p>
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      className="w-full bg-brand-ochre hover:bg-brand-ochre/95 text-white font-bold py-3.5 rounded-xl cursor-pointer shadow-md transition-colors text-xs uppercase tracking-wider"
                    >
                      Submit Volunteer Registration
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }} 
                    animate={{ opacity: 1, scale: 1 }} 
                    className="text-center py-10 space-y-4"
                  >
                    <CheckCircle className="w-12 h-12 text-brand-olive mx-auto" />
                    <h4 className="font-serif font-bold text-base text-brand-charcoal">
                      Registration Complete!
                    </h4>
                    <p className="text-xs text-gray-500 leading-relaxed max-w-sm mx-auto">
                      Thank you, <strong>{volunteerForm.name}</strong>. Your volunteer registration has been successfully filed under our <strong>{volunteerForm.path}</strong> database. We will analyze your expertise and reach out once a suitable opening arises.
                    </p>
                    <button 
                      onClick={() => {
                        setVolunteerSubmitted(false);
                        setVolunteerForm({ name: '', email: '', path: 'Skills Transfer in Cambodia', skills: '', message: '', resumeName: '' });
                      }}
                      className="text-xs font-bold text-brand-olive hover:underline cursor-pointer"
                    >
                      Register with Another Specialty
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        );

      // SUBPAGE 3: Job opportunities and volunteering in Cambodia
      case 'jobs':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12 py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto"
            id="inv-jobs"
          >
            <div className="text-center max-w-xl mx-auto mb-10">
              <h3 className="font-serif font-bold text-2xl text-brand-charcoal mb-3">
                {getLabel('jobsTitle')}
              </h3>
              <p className="text-xs text-gray-500 font-light">
                {language === 'kh' ? 'ចូលរួមជាបុគ្គលិកពេញម៉ោង ឬស្ម័គ្រចិត្តរយៈពេលវែងដើម្បីស្ថាបនាអនាគតកុមារ។' : language === 'fr' ? 'Rejoignez nos équipes professionnelles et donnez du sens à votre métier.' : 'Help us operate schools, coordinate with ministries, or build international donor relations.'}
              </p>
            </div>

            <div className="space-y-8">
              {volunteerOpportunities.jobPostings.map((job) => (
                <div key={job.id} className="bg-white border border-brand-olive/10 hover:border-brand-olive/30 shadow-sm rounded-2xl p-6 sm:p-8 hover:shadow-md transition-all flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex flex-wrap justify-between items-start gap-4">
                      <div className="space-y-1">
                        <h4 className="font-serif font-bold text-lg text-brand-charcoal">{job.title}</h4>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-gray-500 font-medium">
                          <span className="text-brand-olive font-bold">{job.department}</span>
                          <span>• {job.location}</span>
                          <span className="text-brand-ochre font-semibold">{job.type}</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => setJobAppliedFor(job.title)}
                        className="bg-brand-olive hover:bg-brand-olive-dark text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow-sm shrink-0"
                      >
                        Apply Now
                      </button>
                    </div>
                    <p className="text-xs text-gray-600 font-light leading-relaxed">{job.description}</p>
                    <div className="pt-4 border-t border-gray-100">
                      <h5 className="font-bold text-[10px] text-gray-700 uppercase tracking-wider mb-2.5">Core Requirements:</h5>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-500 font-light">
                        {job.requirements.map((req, i) => (
                          <li key={i} className="flex items-start space-x-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-olive shrink-0 mt-2" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Micro Job application Dialog modal */}
            <AnimatePresence>
              {jobAppliedFor && (
                <div className="fixed inset-0 bg-brand-charcoal/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-2xl border border-brand-olive/20 shadow-2xl p-6 sm:p-8 max-w-md w-full relative overflow-hidden"
                  >
                    <button 
                      onClick={() => setJobAppliedFor(null)}
                      className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                    
                    <div className="space-y-4 text-xs">
                      <div className="text-center pb-4 border-b border-gray-100">
                        <Briefcase className="w-10 h-10 text-brand-olive mx-auto mb-2" />
                        <h4 className="font-serif font-bold text-base text-brand-charcoal">Job Application</h4>
                        <p className="text-[10px] text-gray-400 font-mono mt-0.5">{jobAppliedFor}</p>
                      </div>

                      {!jobFormSubmitted ? (
                        <form onSubmit={handleJobApply} className="space-y-4">
                          <div className="space-y-1.5">
                            <label className="font-semibold text-gray-700">Full Name *</label>
                            <input type="text" required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none" placeholder="Sophia Som" />
                          </div>
                          <div className="space-y-1.5">
                            <label className="font-semibold text-gray-700">Email Address *</label>
                            <input type="email" required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none" placeholder="sophia@example.com" />
                          </div>
                          <div className="space-y-1.5">
                            <label className="font-semibold text-gray-700">Brief Motivation Summary</label>
                            <textarea rows={3} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none" placeholder="Explain your alignment..." />
                          </div>
                          <button type="submit" className="w-full bg-brand-olive hover:bg-brand-olive-dark text-white font-bold py-3 rounded-xl transition-all shadow-md cursor-pointer">
                            Submit Application
                          </button>
                        </form>
                      ) : (
                        <div className="text-center py-6 space-y-3">
                          <CheckCircle className="w-10 h-10 text-brand-olive mx-auto" />
                          <h5 className="font-serif font-bold text-sm text-brand-charcoal">Application Filed Successfully!</h5>
                          <p className="text-[11px] text-gray-500 max-w-xs mx-auto">
                            Thank you for applying. Your profile has been passed to our human resources officer. We will review and respond shortly.
                          </p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        );

      // SUBPAGE 4: Books for sale for the benefit of Krousar Thmey
      case 'books':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12 py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
            id="inv-books"
          >
            <div className="text-center max-w-2xl mx-auto space-y-3 mb-8">
              <h3 className="font-serif font-bold text-2xl text-brand-charcoal">
                {getLabel('booksTitle')}
              </h3>
              <p className="text-xs text-gray-500 font-light leading-relaxed">
                {getLabel('bookDesc')}
              </p>
            </div>

            {/* Books catalog grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {booksCatalog.map((book) => (
                <div key={book.id} className="bg-white border border-brand-olive/10 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row group">
                  <div className="relative w-full sm:w-52 h-64 sm:h-auto shrink-0 overflow-hidden bg-gray-50 p-6 flex items-center justify-center">
                    {/* Artistic fallback book cover mockup since standard image could be dry */}
                    <div className="w-36 h-48 bg-brand-olive-dark text-white rounded-md shadow-lg p-4 flex flex-col justify-between relative transform group-hover:rotate-2 transition-transform">
                      <div className="absolute top-0 bottom-0 left-2 w-[1px] bg-white/20" /> {/* Book Spine effect */}
                      <span className="text-[9px] font-mono font-extrabold uppercase tracking-widest text-brand-gold">KT Books</span>
                      <h5 className="font-serif font-bold text-xs leading-tight line-clamp-3">{book.title}</h5>
                      <span className="text-[9px] font-light italic">{book.author}</span>
                    </div>
                  </div>

                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div className="space-y-3 text-xs">
                      <div className="flex justify-between items-start">
                        <span className="font-serif font-bold text-base text-brand-charcoal">{book.title}</span>
                        <span className="font-mono font-extrabold text-brand-ochre text-sm shrink-0 ml-4">{book.price}</span>
                      </div>
                      <p className="text-[11px] text-gray-500 leading-relaxed font-light">{book.description}</p>
                      
                      <div className="pt-3 border-t border-gray-100 space-y-1 text-[11px] text-gray-400">
                        {book.details.map((det, i) => (
                          <div key={i} className="flex items-center space-x-1.5">
                            <span className="w-1 h-1 rounded-full bg-brand-olive" />
                            <span>{det}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 border-t border-gray-100 mt-6">
                      <button
                        onClick={() => setActiveBook(book)}
                        className="w-full flex items-center justify-center space-x-2 bg-brand-olive hover:bg-brand-olive-dark text-white text-xs font-bold py-2.5 rounded-xl transition-all cursor-pointer shadow-sm"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        <span>Purchase Charity Copy</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Book Checkout Modal Dialog */}
            <AnimatePresence>
              {activeBook && (
                <div className="fixed inset-0 bg-brand-charcoal/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-2xl border border-brand-olive/20 shadow-2xl p-6 sm:p-8 max-w-md w-full relative overflow-hidden"
                  >
                    <button 
                      onClick={closeBookModal}
                      className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>

                    <div className="space-y-4 text-xs">
                      <div className="text-center pb-4 border-b border-gray-100">
                        <ShoppingBag className="w-10 h-10 text-brand-olive mx-auto mb-2" />
                        <h4 className="font-serif font-bold text-base text-brand-charcoal">Checkout & Support</h4>
                        <p className="text-[10px] text-gray-400 font-mono mt-0.5">{activeBook.title}</p>
                      </div>

                      {!bookOrderSubmitted ? (
                        <form onSubmit={handleBookOrder} className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                              <label className="font-semibold text-gray-700">Language edition</label>
                              <select 
                                value={bookOrderLanguage}
                                onChange={(e) => setBookOrderLanguage(e.target.value)}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 focus:outline-none"
                              >
                                <option value="English">English</option>
                                <option value="French">French</option>
                                <option value="Khmer">Khmer</option>
                              </select>
                            </div>
                            <div className="space-y-1.5">
                              <label className="font-semibold text-gray-700">Quantity</label>
                              <input 
                                type="number" 
                                min={1} 
                                max={10} 
                                required 
                                value={bookQuantity}
                                onChange={(e) => setBookQuantity(parseInt(e.target.value) || 1)}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 focus:outline-none" 
                              />
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <label className="font-semibold text-gray-700">Full Delivery Name *</label>
                            <input type="text" required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none" placeholder="David Smith" />
                          </div>

                          <div className="space-y-1.5">
                            <label className="font-semibold text-gray-700">Shipping Address *</label>
                            <textarea rows={2} required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none" placeholder="Street Address, City, Country" />
                          </div>

                          {/* Dynamic Cost summary */}
                          <div className="bg-brand-olive-light/30 border border-brand-olive-light rounded-xl p-4 flex justify-between items-center text-brand-charcoal font-semibold">
                            <span>Total (including shipping):</span>
                            <span className="font-mono text-brand-ochre text-sm font-extrabold">
                              ${(parseFloat(activeBook.price.replace('$', '')) * bookQuantity + 5).toFixed(2)}
                            </span>
                          </div>

                          <button type="submit" className="w-full bg-brand-olive hover:bg-brand-olive-dark text-white font-bold py-3 rounded-xl transition-all shadow-md cursor-pointer uppercase tracking-wider text-[11px]">
                            Submit Charity Order
                          </button>
                        </form>
                      ) : (
                        <div className="text-center py-6 space-y-4">
                          <CheckCircle className="w-10 h-10 text-brand-olive mx-auto" />
                          <h5 className="font-serif font-bold text-sm text-brand-charcoal">Order Submitted!</h5>
                          <p className="text-[11px] text-gray-500 max-w-xs mx-auto">
                            Thank you! Your order for <strong>{bookQuantity}x {activeBook.title} ({bookOrderLanguage})</strong> has been successfully placed. Order reference: <strong>#KT-{Math.floor(Math.random() * 90000) + 10000}</strong>. An email with payment and shipment tracking details has been generated.
                          </p>
                          <button 
                            type="button" 
                            onClick={closeBookModal}
                            className="bg-brand-olive text-white px-5 py-2 rounded-xl text-xs font-bold shadow-sm"
                          >
                            Return to catalog
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        );

      default:
        return null;
    }
  };

  // Titles and backgrounds
  const pageDetails = {
    'become-partner': {
      title: language === 'kh' ? 'ចូលរួមជាដៃគូសហការប្រកបដោយនិរន្តរភាព' : language === 'fr' ? 'Soutien Corporatif : Devenir Partenaire' : 'Sustainable Partnerships',
      subtitle: language === 'kh' ? 'កសាងអនាគតកុមារតាមរយៈកិច្ចសហការ និងទំនួលខុសត្រូវសង្គមរបស់លោកអ្នក។' : language === 'fr' ? 'Co-construisez des projets à fort impact social et engagez vos collaborateurs.' : 'Partner with Cambodia’s leading inclusive education NGO to drive positive, long-term impact.',
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1200'
    },
    'volunteer': {
      title: language === 'kh' ? 'ឱកាសស្ម័គ្រចិត្ត និងការផ្ទេរចំណេះដឹង' : language === 'fr' ? 'Bénévolat : Partager Vos Compétences' : 'Volunteer With Us',
      subtitle: language === 'kh' ? 'ជួយបណ្តុះបណ្តាល និងផ្តល់ការគាំទ្រដល់ក្រុមការងារយើងផ្ទាល់នៅកម្ពុជា។' : language === 'fr' ? 'Partagez votre expertise en éducation spéciale, ergothérapie ou traduction.' : 'Transfer specialized pedagogical, clinical, or linguistic crafts directly to our local teams.',
      image: 'https://images.unsplash.com/photo-1559027615-cd9995a0c968?q=80&w=1200'
    },
    'jobs': {
      title: language === 'kh' ? 'ឱកាសការងារ និងការចុះជួយនៅកម្ពុជា' : language === 'fr' ? 'Carrières & Postes au Cambodge' : 'Job Opportunities & Careers',
      subtitle: language === 'kh' ? 'ចូលរួមការងារពេញម៉ោង ឬស្ម័គ្រចិត្តរយៈពេលវែងជាមួយក្រុមការងារយើង។' : language === 'fr' ? 'Découvrez nos offres d’emploi salarié ou de volontariat long-terme.' : 'Join our professional circles in Phnom Penh, Siem Reap, or support global remote efforts.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200'
    },
    'books': {
      title: language === 'kh' ? 'សៀវភៅលក់សម្រាប់មូលនិធិសប្បុរសធម៌' : language === 'fr' ? 'Boutique Solidaire : Nos Livres' : 'Charity Book Catalog',
      subtitle: language === 'kh' ? 'រាល់ថវិកាពីការលក់សៀវភៅ គឺចូលទៅគាំទ្រសកម្មភាពកុមារទាំងអស់។' : language === 'fr' ? '100% des bénéfices soutiennent nos écoles spécialisées au Cambodge.' : 'Read moving, historical archives, with 100% of purchase proceeds funding our schools.',
      image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=1200'
    }
  }[subTab] || {
    title: 'Get Involved',
    subtitle: 'Help Krousar Thmey build futures',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200'
  };

  return (
    <div className="bg-brand-cream" id="involved-container">
      {/* Hero Header */}
      <Hero 
        title={pageDetails.title} 
        subtitle={pageDetails.subtitle} 
        image={pageDetails.image} 
        category={language === 'kh' ? 'ចូលរួមជាមួយយើង' : language === 'fr' ? 'S’engager' : 'Get Involved'}
      />

      {/* Content Slot */}
      <div className="pb-16" id="involved-content-slot">
        {renderInvolvedContent()}
      </div>
    </div>
  );
}
