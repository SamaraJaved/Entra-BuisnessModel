import { motion } from 'framer-motion';
import {
  Mail, Phone, MapPin, Clock,
  PlayCircle, ExternalLink,
} from 'lucide-react';

const InstagramIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const WhatsAppIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const FacebookIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const contactInfo = [
  {
    icon: Mail,
    label: 'Email Us',
    value: 'info@eduxploreaventure.pk',
    sub: 'For general inquiries and bookings',
    color: 'text-sky-600 bg-sky-50',
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: '+92 300 123 4567',
    sub: 'Mon–Sat, 9 AM – 6 PM',
    color: 'text-green-600 bg-green-50',
  },
  {
    icon: MapPin,
    label: 'Based In',
    value: 'Pakistan',
    sub: 'Operating nationwide across all provinces',
    color: 'text-red-500 bg-red-50',
  },
  {
    icon: Clock,
    label: 'Working Hours',
    value: 'Mon–Sat: 9 AM – 7 PM',
    sub: 'Sunday: Inquiries via WhatsApp only',
    color: 'text-amber-600 bg-amber-50',
  },
];

const socials = [
  { icon: InstagramIcon, label: 'Instagram', handle: '@eduxploreaventure', color: 'bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600', href: 'https://instagram.com/eduxploreaventure' },
  { icon: WhatsAppIcon, label: 'WhatsApp', handle: 'EduXplore Aventure', color: 'bg-[#25D366]', href: 'https://wa.me/923001234567' },
  { icon: FacebookIcon, label: 'Facebook', handle: 'EduXplore Aventure', color: 'bg-blue-600', href: '#' },
  { icon: PlayCircle, label: 'YouTube', handle: 'EduXplore Aventure', color: 'bg-red-600', href: '#' },
];

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Vision & Mission', href: '#vision' },
  { label: 'Tour Categories', href: '#categories' },
  { label: 'Custom Trip Planner', href: '#custom-trip' },
  { label: 'Activities', href: '#activities' },
  { label: 'Accommodation', href: '#accommodation' },
  { label: 'Safety', href: '#safety' },
  { label: 'Feedback', href: '#feedback' },
];

export default function Contact() {
  const scroll = (href) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 bg-gradient-to-b from-stone-100 to-stone-200">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-stone-700 text-stone-100 rounded-full text-sm font-semibold tracking-widest uppercase mb-4">
            Get In Touch
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-stone-800 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Contact Us
          </h2>
          <p className="text-stone-500 max-w-2xl mx-auto text-lg">
            We're here to help you plan the perfect educational adventure. Reach out anytime.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-stone-600 to-green-600 mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2"
          >
            <div className="grid sm:grid-cols-2 gap-5 mb-8">
              {contactInfo.map((info, i) => {
                const Icon = info.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -4 }}
                    className="bg-white rounded-2xl p-5 shadow-sm border border-stone-200 hover:shadow-md transition-all flex gap-4"
                  >
                    <div className={`w-11 h-11 rounded-xl ${info.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-stone-400 font-semibold tracking-widest uppercase mb-0.5">{info.label}</p>
                      <p className="text-stone-800 font-bold text-sm">{info.value}</p>
                      <p className="text-stone-400 text-xs mt-0.5">{info.sub}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Social media */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-stone-200">
              <h3 className="font-bold text-stone-800 text-lg mb-4">Follow Our Journey</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {socials.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <motion.a
                      key={i}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="flex flex-col items-center gap-2 p-3 rounded-2xl border border-stone-200 hover:border-stone-300 transition-all group cursor-pointer"
                    >
                      <div className={`w-10 h-10 ${s.color} rounded-xl flex items-center justify-center shadow-sm`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="text-center">
                        <p className="text-xs font-bold text-stone-700">{s.label}</p>
                        <p className="text-xs text-stone-400">{s.handle}</p>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Logo card */}
            <div className="bg-gradient-to-br from-green-700 to-teal-600 rounded-3xl p-6 text-white shadow-xl">
              <div className="mb-4">
                <img src="/logo.png" alt="EduXplore Aventure" className="h-14 w-auto object-contain rounded-xl" />
              </div>
              <p className="text-green-100 text-sm leading-relaxed">
                Pakistan's premier educational tourism startup — transforming travel into a classroom without walls.
              </p>
            </div>

            {/* Quick links */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-stone-200">
              <h3 className="font-bold text-stone-800 text-base mb-4">Quick Links</h3>
              <ul className="space-y-2">
                {quickLinks.map(link => (
                  <li key={link.href}>
                    <button
                      onClick={() => scroll(link.href)}
                      className="w-full text-left flex items-center justify-between text-stone-600 hover:text-green-700 text-sm py-1.5 px-2 rounded-lg hover:bg-green-50 transition-all group"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
