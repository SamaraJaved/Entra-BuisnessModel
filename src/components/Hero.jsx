import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=85')`,
        }}
      />

      {/* Multi-layer gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/75" />
      <div className="absolute inset-0 bg-gradient-to-r from-green-950/40 via-transparent to-teal-950/30" />

      {/* Floating color accents */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 80%, #8fac8a 0%, transparent 50%),
                            radial-gradient(circle at 80% 20%, #6b9e9e 0%, transparent 50%)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-20">

        {/* Logo image — replaces the old compass icon */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, type: 'spring', stiffness: 120 }}
          className="flex justify-center mb-6"
        >
          <div className="relative">
            {/* Soft glow behind logo */}
            <div className="absolute inset-0 rounded-2xl bg-green-400/20 blur-xl scale-110" />
            <img
              src="/logo.png"
              alt="EduXplore Aventure"
              className="relative h-20 w-20 sm:h-24 sm:w-24 object-contain rounded-2xl shadow-2xl"
              style={{ filter: 'drop-shadow(0 6px 24px rgba(0,0,0,0.55))' }}
            />
          </div>
        </motion.div>

        {/* Brand name — kept exactly as original */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1
            className="text-5xl sm:text-6xl lg:text-8xl font-bold text-white mb-2 tracking-tight"
            style={{
              textShadow: '0 4px 20px rgba(0,0,0,0.5)',
              fontFamily: 'Playfair Display, Georgia, serif',
            }}
          >
            EduXplore
          </h1>
          <p className="text-2xl sm:text-3xl lg:text-4xl font-light text-green-300 tracking-[0.3em] uppercase mb-8">
            Aventure
          </p>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="w-24 h-px bg-gradient-to-r from-transparent via-green-400 to-transparent mx-auto mb-8"
        />

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-8"
        >
          <blockquote
            className="text-lg sm:text-xl lg:text-2xl text-white/90 font-light italic max-w-3xl mx-auto leading-relaxed"
            style={{
              textShadow: '0 2px 8px rgba(0,0,0,0.4)',
              fontFamily: 'Playfair Display, Georgia, serif',
            }}
          >
            "The world's greatest classroom has no walls: nature."
          </blockquote>
          <p className="text-green-300 text-sm sm:text-base mt-3 tracking-widest uppercase font-medium">
            — Matshona Dhliwayo
          </p>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-base sm:text-lg lg:text-xl text-white/80 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Explore Pakistan through adventure, culture, science, history, and nature.
          <br className="hidden sm:block" />
          Your journey of discovery starts here.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollToSection('categories')}
            className="px-8 py-4 bg-gradient-to-r from-green-600 to-teal-600 text-white font-semibold rounded-2xl shadow-2xl hover:shadow-green-500/30 transition-all text-base sm:text-lg border border-green-500/30"
          >
            Explore Tours
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollToSection('custom-trip')}
            className="px-8 py-4 bg-white/15 backdrop-blur-sm text-white font-semibold rounded-2xl border border-white/30 hover:bg-white/25 transition-all text-base sm:text-lg"
          >
            Customize Trip
          </motion.button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2 cursor-pointer"
            onClick={() => scrollToSection('vision')}
          >
            <span className="text-white/50 text-xs tracking-widest uppercase">Scroll</span>
            <ChevronDown className="w-5 h-5 text-white/50" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
