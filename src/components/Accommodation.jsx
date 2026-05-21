import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home, Building2, Star, Tent, Users, GraduationCap,
  Check, Plus, X, BedDouble,
} from 'lucide-react';
import { accommodations } from '../data/accommodation';
import { ShoppingCart } from 'lucide-react';

const iconMap = { Home, Building2, Star, Tent, Users, GraduationCap };

export default function Accommodation() {
  const [included, setIncluded] = useState([]);
  const [toast, setToast] = useState('');

  const toggle = (acc) => {
    if (included.find(a => a.id === acc.id)) {
      setIncluded(prev => prev.filter(a => a.id !== acc.id));
    } else {
      setIncluded(prev => [...prev, acc]);
      setToast(`${acc.type} added to trip preferences!`);
      setTimeout(() => setToast(''), 3000);
    }
  };

  return (
    <section id="accommodation" className="py-24 px-4 sm:px-6 bg-stone-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-rose-100 text-rose-800 rounded-full text-sm font-semibold tracking-widest uppercase mb-4">
            Stay Comfortable
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-stone-800 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Accommodation Options
          </h2>
          <p className="text-stone-500 max-w-2xl mx-auto text-lg">
            From budget guesthouses to premium hotels and wilderness camping — we have the right stay for every traveler.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-rose-400 to-amber-400 mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {accommodations.map((acc, i) => {
            const Icon = iconMap[acc.icon] || BedDouble;
            const isIncluded = !!included.find(a => a.id === acc.id);

            return (
              <motion.div
                key={acc.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className={`relative bg-white rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border-2 ${
                  isIncluded ? 'border-green-400 ring-2 ring-green-100' : `border-transparent ${acc.color.split(' ')[1]}`
                }`}
              >
                {/* Badge */}
                <div className="absolute top-4 right-4">
                  <span className={`${acc.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                    {acc.badge}
                  </span>
                </div>

                {/* Top area */}
                <div className={`p-6 ${acc.color.split(' ')[0]} border-b ${acc.color.split(' ')[1]}`}>
                  <div className={`w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-4`}>
                    <Icon className={`w-6 h-6 ${acc.color.split(' ')[0].replace('bg-', 'text-').replace('-50', '-600')}`} />
                  </div>
                  <h3 className="font-bold text-stone-800 text-xl mb-1" style={{ fontFamily: 'Georgia, serif' }}>
                    {acc.type}
                  </h3>
                  <p className="text-stone-500 text-sm leading-relaxed">{acc.description}</p>
                </div>

                {/* Body */}
                <div className="p-6 space-y-4">
                  {/* Facilities */}
                  <div>
                    <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Included</p>
                    <ul className="space-y-1.5">
                      {acc.facilities.map(f => (
                        <li key={f} className="flex items-center gap-2 text-sm text-stone-600">
                          <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => toggle(acc)}
                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all ${
                      isIncluded
                        ? 'bg-green-100 text-green-700 border-2 border-green-400'
                        : 'bg-gradient-to-r from-stone-700 to-stone-600 text-white hover:shadow-lg'
                    }`}
                  >
                    {isIncluded ? (
                      <><Check className="w-4 h-4" /> Added to Trip</>
                    ) : (
                      <><Plus className="w-4 h-4" /> Include in Trip</>
                    )}
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Selected summary */}
        <AnimatePresence>
          {included.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
              className="mt-10 bg-white rounded-3xl border border-green-200 shadow-lg p-6 sm:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <ShoppingCart className="w-5 h-5 text-green-700" />
                <h3 className="font-bold text-stone-800 text-lg">Selected Accommodations</h3>
                <span className="ml-auto text-sm text-stone-500">{included.length} selected</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {included.map(a => (
                  <div key={a.id} className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-full px-4 py-2">
                    <span className="text-green-700 text-sm font-semibold">{a.type}</span>
                    <button onClick={() => toggle(a)} className="text-green-500 hover:text-red-500 transition-colors">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 60 }}
            className="fixed bottom-6 right-6 z-50 bg-green-700 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2 text-sm font-semibold"
          >
            <Check className="w-4 h-4" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
