import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Vision', href: '#vision' },
  { label: 'Categories', href: '#categories' },
  { label: 'Custom Trip', href: '#custom-trip' },
  { label: 'Activities', href: '#activities' },
  { label: 'Accommodation', href: '#accommodation' },
  { label: 'Safety', href: '#safety' },
  { label: 'Feedback', href: '#feedback' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = navLinks.map(l => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActive('#' + sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setIsOpen(false);
    setActive(href);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/97 backdrop-blur-md shadow-lg border-b border-stone-200'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <button
            onClick={() => handleNavClick('#home')}
            className="flex items-center gap-3 group flex-shrink-0"
          >
            <img
              src="/logo.png"
              alt="EduXplore Aventure Logo"
              className="h-9 lg:h-11 w-auto object-contain rounded-xl transition-transform duration-300 group-hover:scale-105"
            />
            <div className="text-left hidden sm:block">
              <div className={`font-bold text-base leading-tight tracking-wide transition-colors ${scrolled ? 'text-green-800' : 'text-white'}`}>
                EduXplore
              </div>
              <div className={`text-xs font-medium tracking-widest uppercase transition-colors ${scrolled ? 'text-teal-600' : 'text-green-200'}`}>
                Aventure
              </div>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  active === link.href
                    ? scrolled
                      ? 'bg-green-100 text-green-800'
                      : 'bg-white/20 text-white'
                    : scrolled
                    ? 'text-stone-600 hover:text-green-800 hover:bg-green-50'
                    : 'text-white/85 hover:text-white hover:bg-white/15'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              scrolled ? 'text-stone-700 hover:bg-stone-100' : 'text-white hover:bg-white/15'
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-white/98 backdrop-blur-md border-t border-stone-200 shadow-xl"
          >
            {/* Logo in mobile menu */}
            <div className="px-4 pt-4 pb-2 flex items-center gap-3 border-b border-stone-100">
              <img src="/logo.png" alt="EduXplore Aventure" className="h-10 w-auto object-contain rounded-lg" />
              <div>
                <p className="font-bold text-green-800 text-sm leading-tight">EduXplore</p>
                <p className="text-teal-600 text-xs tracking-widest uppercase font-medium">Aventure</p>
              </div>
            </div>
            <div className="px-4 pb-4 space-y-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => handleNavClick(link.href)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    active === link.href
                      ? 'bg-green-100 text-green-800'
                      : 'text-stone-700 hover:bg-stone-50 hover:text-green-800'
                  }`}
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
