import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Clock, CheckCircle, Send, Globe } from 'lucide-react';
import { SubTab } from '../../types';
import Hero from '../Hero';
import { contactsData } from '../../data';

interface ContactPageProps {
  subTab: SubTab;
  language: 'en' | 'kh' | 'fr';
}

export default function ContactPage({ subTab, language }: ContactPageProps) {
  
  // Interactive Inquiry state
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', category: 'General', message: '' });

  const labels = {
    formTitle: { en: 'Send a Message to Our Global Teams', kh: 'ផ្ញើសារទៅកាន់ក្រុមការងារសកលរបស់យើង', fr: 'Nous Contacter' },
    formBtn: { en: 'Submit Inquiry', kh: 'ផ្ញើសារ', fr: 'Envoyer le Message' },
    selectBranch: { en: 'Select Global Office Location', kh: 'ជ្រើសរើសការិយាល័យសាខាសកល', fr: 'Sélectionner un Bureau' }
  };

  const getLabel = (key: keyof typeof labels) => labels[key][language] || labels[key]['en'];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setFormSubmitted(true);
    }
  };

  // Get active branch details
  const activeBranchKey = subTab === 'none' ? 'cambodia' : subTab;
  const currentBranch = (contactsData[activeBranchKey as keyof typeof contactsData] || contactsData.cambodia) as any;

  // Branch display titles
  const branchDisplayNames = {
    cambodia: 'Cambodia HQ (Phnom Penh)',
    france: 'France Association (Paris)',
    singapore: 'Singapore Branch (Anson Rd)',
    switzerland: 'Switzerland Branch (Genève)'
  };

  return (
    <div className="bg-brand-cream" id="contact-page-container">
      {/* Hero Header */}
      <Hero 
        title={language === 'kh' ? 'ទំនាក់ទំនងមកយើង' : language === 'fr' ? 'Nous Contacter : Bureaux Globaux' : 'Contact Us: Global Branches'} 
        subtitle={language === 'kh' ? 'ភ្ជាប់ទំនាក់ទំនងជាមួយការិយាល័យ និងក្រុមការងាររបស់យើងនៅកម្ពុជា បារាំង ស្វីស និងសិង្ហបុរី។' : language === 'fr' ? 'Prenez contact avec nos équipes au Cambodge, en France, en Suisse ou à Singapour.' : 'Reach out directly to our coordinates in Sen Sok, Paris, Geneva, or Anson Road.'} 
        image="https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1200" 
        category={language === 'kh' ? 'ទំនាក់ទំនង' : language === 'fr' ? 'Contact' : 'Contact'}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16" id="contact-main-body">
        
        {/* Layout: Info Card + Message Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Active Branch Coordinates */}
          <div className="space-y-8">
            <div className="bg-white border border-brand-olive/10 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex items-center space-x-3 pb-4 border-b border-gray-100">
                <Globe className="w-6 h-6 text-brand-olive" />
                <h3 className="font-serif font-bold text-lg text-brand-charcoal">
                  {branchDisplayNames[activeBranchKey as keyof typeof branchDisplayNames] || 'Cambodia HQ'}
                </h3>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-brand-olive shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="font-bold text-gray-700 block">Postal Address</span>
                    <p className="text-gray-500 font-light leading-relaxed">{currentBranch.address}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-brand-olive shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="font-bold text-gray-700 block">Official Email</span>
                    <a href={`mailto:${currentBranch.email}`} className="text-brand-olive hover:underline font-semibold font-mono">
                      {currentBranch.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-brand-olive shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="font-bold text-gray-700 block">Phone Line</span>
                    <a href={`tel:${currentBranch.phone}`} className="text-gray-700 hover:underline font-semibold font-mono">
                      {currentBranch.phone}
                    </a>
                  </div>
                </div>

                {currentBranch.hours && (
                  <div className="flex items-start space-x-3">
                    <Clock className="w-5 h-5 text-brand-olive shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <span className="font-bold text-gray-700 block">Hours of Operation</span>
                      <p className="text-gray-500 font-light">{currentBranch.hours}</p>
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* Embedded Google Map (HQ Cambodia) or representation placeholder */}
            {activeBranchKey === 'cambodia' && currentBranch.mapIframe && (
              <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm h-64 relative">
                <iframe 
                  src={currentBranch.mapIframe} 
                  className="w-full h-full border-0" 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer"
                  title="Krousar Thmey Cambodia Location Map"
                />
              </div>
            )}
          </div>

          {/* Interactive Request Form */}
          <div className="bg-white border border-brand-olive/10 rounded-2xl shadow-sm p-8 sm:p-10 relative overflow-hidden" id="general-contact-form">
            <div className="absolute top-0 left-0 h-1.5 w-full bg-brand-olive" />
            <h3 className="font-serif font-bold text-lg text-brand-charcoal mb-6 text-center">
              {getLabel('formTitle')}
            </h3>

            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.form 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="space-y-6 text-xs"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="font-semibold text-gray-700">Full Name *</label>
                      <input 
                        type="text" 
                        required 
                        value={formData.name} 
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-olive" 
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-semibold text-gray-700">Email Address *</label>
                      <input 
                        type="email" 
                        required 
                        value={formData.email} 
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-olive" 
                        placeholder="john.doe@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="font-semibold text-gray-700">Phone Number</label>
                      <input 
                        type="text" 
                        value={formData.phone} 
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-olive" 
                        placeholder="+855 12 345 678"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-semibold text-gray-700">Inquiry Department</label>
                      <select 
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-olive"
                      >
                        <option value="General">General Inquiry</option>
                        <option value="Sponsorship">Child Sponsorship</option>
                        <option value="Partnership">Corporate Partnership</option>
                        <option value="Volunteering">Volunteering & Jobs</option>
                        <option value="Books">Charity Books Ordering</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-semibold text-gray-700">Detailed Message *</label>
                    <textarea 
                      rows={5} 
                      required
                      value={formData.message} 
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-olive" 
                      placeholder="Please write down your inquiry detail..."
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-brand-olive hover:bg-brand-olive-dark text-white font-bold py-3.5 rounded-xl cursor-pointer shadow-md transition-colors text-xs uppercase tracking-wider flex items-center justify-center space-x-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{getLabel('formBtn')}</span>
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  className="text-center py-12 space-y-4"
                >
                  <CheckCircle className="w-12 h-12 text-brand-olive mx-auto" />
                  <h4 className="font-serif font-bold text-base text-brand-charcoal">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed max-w-sm mx-auto">
                    Thank you, <strong>{formData.name}</strong>. Your message regarding <strong>{formData.category}</strong> has been successfully transmitted to our active desk officers. We will review and respond to you as soon as possible.
                  </p>
                  <button 
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: '', email: '', phone: '', category: 'General', message: '' });
                    }}
                    className="text-xs font-bold text-brand-olive hover:underline cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </div>
  );
}
