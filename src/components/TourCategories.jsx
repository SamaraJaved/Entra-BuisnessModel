import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ChevronDown, X, ArrowRight } from 'lucide-react';
import { categories } from '../data/categories';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function TourCategories() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleView = (cat) => {
    setSelectedCategory(prev => prev?.id === cat.id ? null : cat);
    if (!selectedCategory || selectedCategory.id !== cat.id) {
      setTimeout(() => {
        const el = document.getElementById('cat-detail');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 200);
    }
  };

  return (
    <section id="categories" className="py-24 px-4 sm:px-6 bg-gradient-to-b from-stone-50 to-[#faf8f3]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-800 rounded-full text-sm font-semibold tracking-widest uppercase mb-4">
            Explore Pakistan
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-stone-800 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Tour Categories
          </h2>
          <p className="text-stone-500 max-w-2xl mx-auto text-lg">
            From ancient civilizations to cutting-edge science — choose your learning adventure across Pakistan.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-teal-500 to-green-500 mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Category grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={fadeUp}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ y: -5 }}
              className={`relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group border-2 ${
                selectedCategory?.id === cat.id ? 'border-teal-400 ring-2 ring-teal-200' : 'border-transparent'
              }`}
              onClick={() => handleView(cat)}
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} opacity-70`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-white font-bold text-sm leading-tight" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.6)' }}>
                    {cat.title}
                  </h3>
                </div>
                <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm rounded-lg px-2 py-1">
                  <span className="text-white text-xs font-semibold">{cat.destinations.length} sites</span>
                </div>
              </div>

              {/* Card body */}
              <div className="bg-white p-4">
                <p className="text-stone-500 text-xs leading-relaxed mb-3 line-clamp-2">{cat.description}</p>
                <button
                  className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    selectedCategory?.id === cat.id
                      ? 'bg-teal-600 text-white'
                      : 'bg-stone-100 text-stone-700 hover:bg-teal-50 hover:text-teal-700'
                  }`}
                >
                  {selectedCategory?.id === cat.id ? (
                    <>Hide Destinations <X className="w-3.5 h-3.5" /></>
                  ) : (
                    <>View Destinations <ChevronDown className="w-3.5 h-3.5" /></>
                  )}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Destination detail panel */}
        <AnimatePresence>
          {selectedCategory && (
            <motion.div
              id="cat-detail"
              key={selectedCategory.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="bg-white rounded-3xl shadow-xl border border-teal-100 overflow-hidden">
                {/* Panel header */}
                <div className="relative h-40 sm:h-52 overflow-hidden">
                  <img
                    src={selectedCategory.image}
                    alt={selectedCategory.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-transparent" />
                  <div className="absolute inset-0 flex items-center px-8 sm:px-12">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2" style={{ fontFamily: 'Georgia, serif' }}>
                        {selectedCategory.title}
                      </h3>
                      <p className="text-white/80 text-sm max-w-xl">{selectedCategory.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className="absolute top-4 right-4 w-9 h-9 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Destinations grid */}
                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-2 mb-6">
                    <MapPin className="w-5 h-5 text-teal-600" />
                    <h4 className="font-bold text-stone-800 text-lg">
                      {selectedCategory.destinations.length} Destinations
                    </h4>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {selectedCategory.destinations.map((dest, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.04 }}
                        className="group p-4 rounded-xl bg-stone-50 border border-stone-200 hover:border-teal-300 hover:bg-teal-50 transition-all cursor-default"
                      >
                        <div className="flex items-start gap-2 mb-2">
                          <div className="w-2 h-2 rounded-full bg-teal-500 mt-1.5 flex-shrink-0" />
                          <p className="font-semibold text-stone-800 text-sm leading-tight group-hover:text-teal-800 transition-colors">
                            {dest.name}
                          </p>
                        </div>
                        <p className="text-stone-500 text-xs leading-relaxed pl-4">{dest.detail}</p>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-6 flex justify-center">
                    <button
                      onClick={() => {
                        document.getElementById('custom-trip')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-xl font-semibold text-sm hover:shadow-lg hover:scale-105 transition-all"
                    >
                      Plan a Trip to {selectedCategory.title.split('&')[0].trim()}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
