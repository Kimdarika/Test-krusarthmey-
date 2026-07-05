import { motion } from 'motion/react';

interface HeroProps {
  title: string;
  subtitle?: string;
  image: string;
  category?: string;
}

export default function Hero({ title, subtitle, image, category }: HeroProps) {
  return (
    <section className="relative h-[28rem] lg:h-[32rem] flex items-center justify-center overflow-hidden" id="hero-section">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover" 
          referrerPolicy="no-referrer"
        />
        {/* Soft, professional charcoal overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/70 to-brand-charcoal/30" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        
        {category && (
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block bg-brand-olive px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase mb-4 text-white shadow-md border border-white/10"
          >
            {category}
          </motion.span>
        )}

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight max-w-4xl mx-auto drop-shadow-sm"
        >
          {title}
        </motion.h2>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-sm sm:text-base lg:text-lg text-gray-200 font-sans font-light max-w-2xl mx-auto leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
        
      </div>
      
      {/* Dynamic Wave-Cut Bottom Border for human, editorial feeling */}
      <div className="absolute bottom-0 left-0 right-0 h-8 bg-brand-cream" style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 0)' }} />
    </section>
  );
}
