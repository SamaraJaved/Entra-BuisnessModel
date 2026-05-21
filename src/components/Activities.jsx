import { motion } from 'framer-motion';
import {
  Mountain, BookOpen, Landmark, Factory, FlaskConical,
  Tent, Camera, UtensilsCrossed, Eye, GraduationCap,
} from 'lucide-react';
import { activities } from '../data/activities';

const iconMap = {
  Mountain, BookOpen, Landmark, Factory, FlaskConical,
  Tent, Camera, UtensilsCrossed, Eye, GraduationCap,
};

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Activities() {
  return (
    <section id="activities" className="py-24 px-4 sm:px-6 bg-gradient-to-b from-[#faf8f3] to-stone-100">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-emerald-100 text-emerald-800 rounded-full text-sm font-semibold tracking-widest uppercase mb-4">
            What You'll Do
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-stone-800 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Activities You Can Experience
          </h2>
          <p className="text-stone-500 max-w-2xl mx-auto text-lg">
            Every EduXplore journey is packed with hands-on, immersive experiences that go far beyond the classroom.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Activities grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5"
        >
          {activities.map((act) => {
            const Icon = iconMap[act.icon];
            return (
              <motion.div
                key={act.id}
                variants={item}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`group p-6 rounded-2xl border-2 ${act.color} hover:shadow-xl transition-all duration-300 cursor-default`}
              >
                <div className={`w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${act.iconColor}`}>
                  {Icon && <Icon className="w-6 h-6" />}
                </div>
                <h3 className="font-bold text-stone-800 text-sm mb-2 leading-tight">
                  {act.title}
                </h3>
                <p className="text-stone-500 text-xs leading-relaxed">
                  {act.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 relative overflow-hidden rounded-3xl"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/90 via-green-900/75 to-teal-900/80" />
          <div className="relative px-8 py-12 sm:px-14 sm:py-16 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2" style={{ fontFamily: 'Georgia, serif' }}>
                Ready for an educational adventure?
              </h3>
              <p className="text-green-200 text-base max-w-lg">
                Pakistan is waiting to be your classroom. Start planning your journey today.
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.getElementById('custom-trip')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex-shrink-0 px-8 py-4 bg-white text-green-800 font-bold rounded-2xl shadow-xl hover:shadow-white/20 transition-all text-base"
            >
              Plan My Trip
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
