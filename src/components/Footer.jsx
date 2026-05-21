import { motion } from 'framer-motion';
import { Heart, ArrowUp } from 'lucide-react';

const sections = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'Vision & Mission', href: '#vision' },
      { label: 'Tour Categories', href: '#categories' },
      { label: 'Custom Trip Planner', href: '#custom-trip' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Activities', href: '#activities' },
      { label: 'Accommodation', href: '#accommodation' },
      { label: 'Safety Info', href: '#safety' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Feedback & Queries', href: '#feedback' },
      { label: 'Contact Us', href: '#contact' },
    ],
  },
];

export default function Footer() {
  const scroll = (href) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-br from-stone-900 via-green-950 to-stone-900 text-stone-300">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <img
                src="/logo.png"
                alt="EduXplore Aventure"
                className="h-16 w-auto object-contain rounded-xl"
                style={{ filter: 'brightness(0.95)' }}
              />
            </div>
            <p className="text-stone-400 text-sm leading-relaxed mb-5">
              Pakistan's premier educational tourism startup — transforming travel into a real-world classroom through adventure, culture, history, and science.
            </p>
            <blockquote className="border-l-2 border-green-600 pl-3 text-stone-400 text-xs italic leading-relaxed">
              "The world's greatest classroom has no walls: nature."
              <br />
              <span className="text-green-400 not-italic font-medium">— Matshona Dhliwayo</span>
            </blockquote>
          </div>

          {/* Link columns */}
          {sections.map((sec) => (
            <div key={sec.title}>
              <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-4">{sec.title}</h4>
              <ul className="space-y-2.5">
                {sec.links.map(link => (
                  <li key={link.href}>
                    <button
                      onClick={() => scroll(link.href)}
                      className="text-stone-400 hover:text-green-400 text-sm transition-colors text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-stone-500 text-sm text-center sm:text-left">
            © 2026 EduXplore Aventure. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-stone-500 text-xs">
            <span>Built with</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500" />
            <span>for Pakistan's explorers</span>
          </div>
          {/* Back to top */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scroll('#home')}
            className="w-9 h-9 bg-green-700 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors shadow-lg"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4 text-white" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
