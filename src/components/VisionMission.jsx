import { motion } from 'framer-motion';
import { Eye, Target, Leaf, Globe } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function VisionMission() {
  return (
    <section id="vision" className="py-24 px-4 sm:px-6 bg-[#faf8f3]">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-green-100 text-green-800 rounded-full text-sm font-semibold tracking-widest uppercase mb-4">
            Our Purpose
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-stone-800 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Vision & Mission
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-green-500 to-teal-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Vision Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.1 }}
            whileHover={{ y: -6 }}
            className="relative overflow-hidden rounded-3xl border border-green-100 bg-white shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            {/* Top accent bar */}
            <div className="h-1.5 bg-gradient-to-r from-green-500 to-emerald-400" />

            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-green-50 to-transparent rounded-bl-full opacity-60" />

            <div className="p-8 sm:p-10 relative">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-600 to-emerald-500 flex items-center justify-center shadow-lg">
                  <Eye className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-stone-800" style={{ fontFamily: 'Georgia, serif' }}>
                    Our Vision
                  </h3>
                  <p className="text-green-600 text-sm font-medium mt-0.5">What we strive for</p>
                </div>
              </div>

              <p className="text-stone-600 text-base sm:text-lg leading-relaxed mb-6">
                To make Pakistan a living classroom where people can learn through travel, nature, culture, history, science, and real-world experiences.
              </p>

              <div className="flex flex-wrap gap-2">
                {['Education', 'Travel', 'Discovery', 'Growth'].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-semibold border border-green-200">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Mission Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.2 }}
            whileHover={{ y: -6 }}
            className="relative overflow-hidden rounded-3xl border border-teal-100 bg-white shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            <div className="h-1.5 bg-gradient-to-r from-teal-500 to-sky-400" />
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-teal-50 to-transparent rounded-bl-full opacity-60" />

            <div className="p-8 sm:p-10 relative">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-600 to-sky-500 flex items-center justify-center shadow-lg">
                  <Target className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-stone-800" style={{ fontFamily: 'Georgia, serif' }}>
                    Our Mission
                  </h3>
                  <p className="text-teal-600 text-sm font-medium mt-0.5">How we get there</p>
                </div>
              </div>

              <p className="text-stone-600 text-base sm:text-lg leading-relaxed mb-6">
                To provide safe, educational, and memorable tours across Pakistan with the help of local guides, instructors, and experts, while promoting responsible tourism, cultural respect, and environmental awareness.
              </p>

              <div className="flex flex-wrap gap-2">
                {['Safety', 'Culture', 'Environment', 'Community'].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-semibold border border-teal-200">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeUp}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          {[
            { value: '8+', label: 'Tour Categories', icon: <Globe className="w-5 h-5" /> },
            { value: '80+', label: 'Destinations', icon: <Leaf className="w-5 h-5" /> },
            { value: '100%', label: 'Front-end Only', icon: <Target className="w-5 h-5" /> },
            { value: '4+', label: 'Provinces Covered', icon: <Eye className="w-5 h-5" /> },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center py-6 px-4 bg-white rounded-2xl border border-stone-100 shadow-sm"
            >
              <div className="flex justify-center text-green-600 mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold text-stone-800 mb-1" style={{ fontFamily: 'Georgia, serif' }}>
                {stat.value}
              </div>
              <div className="text-xs text-stone-500 font-medium tracking-wide">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
