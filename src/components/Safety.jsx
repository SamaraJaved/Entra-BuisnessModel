import { motion } from 'framer-motion';
import {
  ShieldCheck, HeartPulse, MapPinned, Phone, Bus, Users,
} from 'lucide-react';

const safetyItems = [
  {
    icon: ShieldCheck,
    title: 'Verified Local Guides',
    description: 'All guides are licensed, locally experienced, and trained in safety protocols for their specific regions.',
    color: 'from-green-600 to-emerald-500',
  },
  {
    icon: HeartPulse,
    title: 'First Aid Support',
    description: 'Trained first aid personnel accompany all trips, with medical kits and emergency response plans.',
    color: 'from-red-500 to-rose-500',
  },
  {
    icon: MapPinned,
    title: 'Planned Routes',
    description: 'All itineraries are pre-scouted and risk-assessed. Route deviations require guide approval.',
    color: 'from-blue-600 to-sky-500',
  },
  {
    icon: Phone,
    title: 'Emergency Contact Support',
    description: '24/7 emergency contact lines with local authorities, hospitals, and family coordination support.',
    color: 'from-amber-600 to-orange-500',
  },
  {
    icon: Bus,
    title: 'Safe Transport Options',
    description: 'All vehicles are inspected, insured, and operated by vetted drivers with appropriate licenses.',
    color: 'from-indigo-600 to-violet-500',
  },
  {
    icon: Users,
    title: 'Group Supervision',
    description: 'Adequate supervisor-to-traveler ratios maintained. Special attention for student and youth groups.',
    color: 'from-teal-600 to-cyan-500',
  },
];

export default function Safety() {
  return (
    <section
      id="safety"
      className="relative py-28 px-4 sm:px-6 overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-green-950/92 via-green-900/85 to-teal-950/90" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-5">
            <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
              <ShieldCheck className="w-8 h-8 text-green-300" />
            </div>
          </div>
          <span className="inline-block px-4 py-1.5 bg-white/15 text-green-200 rounded-full text-sm font-semibold tracking-widest uppercase mb-4 border border-white/20">
            Our Commitment
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Georgia, serif', textShadow: '0 2px 12px rgba(0,0,0,0.4)' }}>
            Your Safety Comes First
          </h2>
          <p className="text-green-100 max-w-3xl mx-auto text-lg leading-relaxed">
            At EduXplore Aventure, every journey is planned with safety, comfort, and responsible travel in mind. We coordinate with local guides, trained instructors, and support teams to ensure that travelers enjoy a secure and well-managed experience. From first-aid support to guided routes and clear communication, we aim to make every trip safe, educational, and memorable.
          </p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-green-400 to-transparent mx-auto mt-6" />
        </motion.div>

        {/* Safety cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {safetyItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-105 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-white font-bold text-base mb-2">{item.title}</h3>
                <p className="text-green-100/80 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-14 text-center"
        >
          <p className="text-green-200 text-base mb-6">
            Have safety concerns or special requirements? Reach out to us directly.
          </p>
          <a
            href="https://wa.me/923001234567"
            target="_blank"
            rel="noopener noreferrer"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 bg-white text-green-800 font-bold rounded-2xl shadow-xl hover:shadow-white/20 transition-all text-base"
            >
              Contact Our Safety Team
            </motion.button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
