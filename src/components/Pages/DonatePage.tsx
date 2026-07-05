import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, CreditCard, Sparkles, CheckCircle, ShieldCheck, ArrowRight, Clipboard } from 'lucide-react';
import Hero from '../Hero';

interface DonatePageProps {
  language: 'en' | 'kh' | 'fr';
}

export default function DonatePage({ language }: DonatePageProps) {
  const [selectedTier, setSelectedTier] = useState<number>(35);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [paymentSubmitted, setPaymentSubmitted] = useState<boolean>(false);
  const [donorName, setDonorName] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');

  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const sponsorshipTiers = [
    {
      amount: 15,
      title: { en: 'Sponsor Learning Supplies', kh: 'ឧបត្ថម្ភសៀវភៅ និងសម្ភារៈសិក្សា', fr: 'Soutien Fournitures Scolaires' },
      description: { en: 'Provides specialized tactile papers, Braille slate tools, and custom sign-language guides for 1 blind or deaf child.', kh: 'ផ្ដល់ក្រដាសស្ទាប ឧបករណ៍សរសេរអក្សរស្ទាប និងសៀវភៅភាសាសញ្ញាសម្រាប់កុមារម្នាក់។', fr: 'Fournit le papier tactile, le poinçon et les guides de langue des signes pour un enfant.' }
    },
    {
      amount: 35,
      title: { en: 'Sponsor Sensory Education', kh: 'ឧបត្ថម្ភការអប់រំ និងសុខភាព', fr: 'Scolarité Spéciale Mensuelle' },
      description: { en: 'Fonds full classroom tuition, specialized educators, and routine pediatric sight/hearing health screenings.', kh: 'ឧបត្ថម្ភការសិក្សាពេញលេញ គ្រូបង្រៀនឯកទេស និងការចុះពិនិត្យភ្នែក/ត្រចៀកជាប្រចាំ។', fr: 'Finance l’apprentissage régulier, les salaires d’enseignants et les bilans de santé.' }
    },
    {
      amount: 75,
      title: { en: 'Full Residential Welfare Protection', kh: 'ឧបត្ថម្ភការស្នាក់នៅ និងម្ហូបអាហារ', fr: 'Prise en Charge Résidentielle' },
      description: { en: 'Ensures family-style residential shelter, hot meals, and a dedicated housemother for street-children in need.', kh: 'ធានាការស្នាក់នៅបែបគ្រួសារ អាហារក្តៅៗ និងម្តាយផ្ទះថែទាំកុមារកំព្រា ឬកុមារតាមចិញ្ចើមផ្លូវ។', fr: 'Garantit l’hébergement sécurisé, trois repas chauds par jour et l’encadrement éducatif.' }
    }
  ];

  const handleDonateSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (donorName && donorEmail) {
      setPaymentSubmitted(true);
    }
  };

  const activeAmount = customAmount ? parseFloat(customAmount) : selectedTier;

  return (
    <div className="bg-brand-cream" id="donate-page-container">
      {/* Hero Banner */}
      <Hero 
        title={language === 'kh' ? 'ឧបត្ថម្ភ និងផ្លាស់ប្តូរវាសនាកុមារ' : language === 'fr' ? 'Soutenir l’Inclusion : Faire un Don' : 'Sponsor a Child’s Future Today'} 
        subtitle={language === 'kh' ? 'រាល់ថវិការបស់លោកអ្នក គឺជួយកសាងក្តីសង្ឃឹម និងឱកាសស្មើគ្នាដល់កុមារគរថ្លង់/ពិការភ្នែក និងកុមារកំព្រា។' : language === 'fr' ? 'Chaque contribution offre des outils d’autonomie et un cadre de vie digne à nos enfants bénéficiaires.' : 'Your generous contribution channels specialized tools, clinical aids, and family-style shelters straight to children in need.'} 
        image="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200" 
        category={language === 'kh' ? 'ឧបត្ថម្ភ' : language === 'fr' ? 'Faire un Don' : 'Donate'}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16" id="donate-main-body">
        
        <AnimatePresence mode="wait">
          {!paymentSubmitted ? (
            <motion.div 
              key="donate-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start"
            >
              
              {/* Sponsorship Tiers Picker (3 cols) */}
              <div className="lg:col-span-3 space-y-8">
                <div className="space-y-2">
                  <h3 className="font-serif font-bold text-xl text-brand-charcoal">
                    {language === 'kh' ? 'ជ្រើសរើសកម្រិតឧបត្ថម្ភរបស់លោកអ្នក' : language === 'fr' ? 'Choisissez Votre Formule de Soutien' : 'Select Your Impact Level'}
                  </h3>
                  <p className="text-xs text-gray-500 font-light">
                    {language === 'kh' ? 'ជ្រើសរើសកញ្ចប់មួយខាងក្រោម ឬបញ្ចូលចំនួនទឹកប្រាក់តាមការស្ម័គ្រចិត្ត។' : language === 'fr' ? 'Sélectionnez un montant suggéré ou saisissez un don libre ci-dessous.' : 'Select a pre-calculated monthly sponsorship amount or type your custom support.'}
                  </p>
                </div>

                <div className="space-y-4">
                  {sponsorshipTiers.map((tier) => (
                    <div 
                      key={tier.amount}
                      onClick={() => {
                        setSelectedTier(tier.amount);
                        setCustomAmount('');
                      }}
                      className={`border-2 rounded-2xl p-6 flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center cursor-pointer transition-all ${
                        selectedTier === tier.amount && !customAmount
                          ? 'border-brand-olive bg-white shadow-md'
                          : 'border-gray-200 bg-white/60 hover:bg-white'
                      }`}
                    >
                      <div className="space-y-1 max-w-md">
                        <h4 className="font-serif font-bold text-sm text-brand-charcoal">
                          {tier.title[language]}
                        </h4>
                        <p className="text-[11px] text-gray-500 leading-relaxed font-light">
                          {tier.description[language]}
                        </p>
                      </div>
                      <div className="font-mono text-brand-olive font-extrabold text-xl shrink-0 self-end sm:self-center">
                        ${tier.amount}<span className="text-xs font-sans text-gray-400">/mo</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Custom Amount entry */}
                <div className="bg-white border border-brand-olive/10 rounded-2xl p-6 flex items-center justify-between gap-6">
                  <span className="text-xs font-semibold text-gray-700">Enter custom donation amount:</span>
                  <div className="relative w-40">
                    <span className="absolute left-3.5 top-2.5 font-mono text-gray-400 font-bold">$</span>
                    <input 
                      type="number"
                      min={5}
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        setSelectedTier(0);
                      }}
                      placeholder="Custom"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-8 pr-4 py-2 text-xs focus:outline-none focus:border-brand-olive"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Details Card (2 cols) */}
              <div className="lg:col-span-2 bg-white border border-brand-olive/10 rounded-2xl p-6 sm:p-8 shadow-sm relative overflow-hidden" id="donation-checkout-panel">
                <div className="absolute top-0 left-0 h-1.5 w-full bg-brand-ochre" />
                
                <h3 className="font-serif font-bold text-base text-brand-charcoal mb-6 flex items-center space-x-2">
                  <CreditCard className="w-5 h-5 text-brand-olive" />
                  <span>Secure Checkout</span>
                </h3>

                <form onSubmit={handleDonateSubmit} className="space-y-5 text-xs">
                  <div className="space-y-1.5">
                    <label className="font-semibold text-gray-700">Donor Name *</label>
                    <input 
                      type="text" 
                      required 
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-brand-olive" 
                      placeholder="Marie Dupont"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-semibold text-gray-700">Donor Email *</label>
                    <input 
                      type="email" 
                      required 
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-brand-olive" 
                      placeholder="marie.dupont@example.com"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-semibold text-gray-700">Card Number *</label>
                    <input 
                      type="text" 
                      required 
                      maxLength={19}
                      value={paymentData.cardNumber}
                      onChange={(e) => setPaymentData({ ...paymentData, cardNumber: e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim() })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-brand-olive font-mono" 
                      placeholder="4000 1234 5678 9010"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-semibold text-gray-700">Expiry *</label>
                      <input 
                        type="text" 
                        required 
                        maxLength={5}
                        value={paymentData.expiry}
                        onChange={(e) => setPaymentData({ ...paymentData, expiry: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-brand-olive font-mono" 
                        placeholder="MM/YY"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-semibold text-gray-700">CVV *</label>
                      <input 
                        type="password" 
                        required 
                        maxLength={3}
                        value={paymentData.cvv}
                        onChange={(e) => setPaymentData({ ...paymentData, cvv: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-brand-olive font-mono" 
                        placeholder="123"
                      />
                    </div>
                  </div>

                  {/* Summary cost */}
                  <div className="bg-brand-olive-light/40 border border-brand-olive-light rounded-xl p-4 flex justify-between items-center text-brand-charcoal font-bold text-xs">
                    <span>Sponsorship commitment:</span>
                    <span className="font-mono text-brand-ochre text-sm font-extrabold">
                      ${activeAmount.toFixed(2)}/mo
                    </span>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-brand-olive hover:bg-brand-olive-dark text-white font-bold py-3.5 rounded-xl transition-all shadow-md cursor-pointer uppercase tracking-wider text-[11px] flex items-center justify-center space-x-2"
                  >
                    <Heart className="w-4 h-4 fill-white" />
                    <span>Authorize Donation Commitment</span>
                  </button>

                  <div className="flex items-center justify-center space-x-1.5 text-[10px] text-gray-400 font-medium">
                    <ShieldCheck className="w-4 h-4 text-brand-olive" />
                    <span>SSL Encrypted Transactions</span>
                  </div>

                </form>
              </div>

            </motion.div>
          ) : (
            /* PRINTABLE IMPACT CERTIFICATE VIEW ON SUCCESS */
            <motion.div 
              key="donate-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-2xl mx-auto bg-white border-2 border-brand-olive-light rounded-2xl shadow-xl p-8 sm:p-12 relative overflow-hidden"
              id="impact-certificate"
            >
              {/* Golden border frame */}
              <div className="absolute inset-4 border border-brand-gold/20 rounded-xl pointer-events-none" />
              
              <div className="space-y-8 text-center text-xs text-gray-600 relative z-10 py-4">
                <div className="space-y-2">
                  <Sparkles className="w-10 h-10 text-brand-gold mx-auto animate-pulse" />
                  <h3 className="font-serif font-bold text-brand-olive text-lg sm:text-xl uppercase tracking-widest">
                    Certificate of Appreciation
                  </h3>
                  <p className="text-[10px] text-brand-ochre font-mono font-extrabold tracking-widest uppercase">
                    Krousar Thmey Organization Cambodia
                  </p>
                </div>

                <div className="space-y-4 max-w-md mx-auto leading-relaxed">
                  <p className="text-gray-400">This certificate is proudly awarded to</p>
                  <h4 className="font-serif font-bold text-2xl text-brand-charcoal border-b border-brand-olive/15 pb-2">
                    {donorName}
                  </h4>
                  <p className="text-gray-500 font-light leading-relaxed">
                    In deep appreciation for authorizing a compassionate monthly educational and welfare sponsorship commitment of <strong className="font-mono text-brand-ochre text-base">${activeAmount.toFixed(2)}</strong>.
                  </p>
                  <p className="text-[11px] text-gray-400 font-light italic">
                    Your contribution directly provides specialized pedagogies, custom Braille papers, diagnostic clinical test kits, and family shelter security to sensory-impaired children across Cambodia.
                  </p>
                </div>

                {/* Footer signatures and references */}
                <div className="grid grid-cols-2 gap-8 pt-8 border-t border-gray-100 max-w-md mx-auto">
                  <div className="text-center">
                    <span className="block font-serif italic text-brand-charcoal text-xs">Mrs. Chanthol Oung</span>
                    <span className="block text-[9px] font-mono font-bold text-gray-400 uppercase mt-1">Executive President (KH)</span>
                  </div>
                  <div className="text-center space-y-1">
                    <span className="block text-[9px] font-mono font-bold text-gray-400 uppercase">TX Reference Code</span>
                    <span className="bg-gray-50 border border-gray-100 px-2.5 py-1 rounded font-mono text-brand-olive font-bold text-[10px] block truncate">
                      KT-{Math.floor(Math.random() * 900000) + 100000}
                    </span>
                  </div>
                </div>

                <div className="pt-6">
                  <button 
                    onClick={() => {
                      setPaymentSubmitted(false);
                      setDonorName('');
                      setDonorEmail('');
                      setCustomAmount('');
                      setPaymentData({ cardNumber: '', expiry: '', cvv: '' });
                    }}
                    className="bg-brand-olive text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow hover:bg-brand-olive-dark transition-all cursor-pointer"
                  >
                    Commit Another Donation
                  </button>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
