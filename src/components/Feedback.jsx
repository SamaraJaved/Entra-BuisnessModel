import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, CheckCircle, ExternalLink } from 'lucide-react';

/* ── Inline SVG brand icons (no extra package needed) ── */
const WhatsAppIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const InstagramIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

export default function Feedback() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.message.trim() || form.message.length < 10) e.message = 'Please write at least 10 characters';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setErrors({});
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 7000);
  };

  return (
    <section id="feedback" className="py-24 px-4 sm:px-6 bg-[#faf8f3]">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-sky-100 text-sky-800 rounded-full text-sm font-semibold tracking-widest uppercase mb-4">
            Hear From You
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-stone-800 mb-4">
            Feedback & Queries
          </h2>
          <p className="text-stone-500 max-w-2xl mx-auto text-lg">
            Have a question, suggestion, or just want to say hello? We'd love to hear from you.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-400 to-teal-400 mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* ── Feedback form ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-3xl shadow-xl border border-stone-100 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-sky-600 to-teal-600 px-8 py-6">
              <h3 className="text-white font-bold text-xl">Send Us a Message</h3>
              <p className="text-sky-100 text-sm mt-1">We respond within 24 hours.</p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-1.5">Your Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  placeholder="Your full name"
                  className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-400' : 'border-stone-200'} focus:outline-none focus:ring-2 focus:ring-sky-400 text-sm bg-stone-50`}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-1.5">Email Address *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                  placeholder="your@email.com"
                  className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-400' : 'border-stone-200'} focus:outline-none focus:ring-2 focus:ring-sky-400 text-sm bg-stone-50`}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-1.5">Your Message *</label>
                <textarea
                  value={form.message}
                  onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  placeholder="Write your feedback, question, or suggestion here..."
                  rows={5}
                  className={`w-full px-4 py-3 rounded-xl border ${errors.message ? 'border-red-400' : 'border-stone-200'} focus:outline-none focus:ring-2 focus:ring-sky-400 text-sm bg-stone-50 resize-none`}
                />
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                <p className="text-xs text-stone-400 mt-1 text-right">{form.message.length} characters</p>
              </div>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-green-50 border border-green-200 rounded-2xl p-4 flex items-start gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-green-800 font-bold text-sm">Thank you for your feedback!</p>
                      <p className="text-green-600 text-xs mt-0.5">We will contact you soon.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-sky-600 to-teal-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all text-base"
              >
                <Send className="w-5 h-5" />
                Send Message
              </motion.button>
            </form>
          </motion.div>

          {/* ── Connect / QR section ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-5"
          >

            {/* WhatsApp Channel Card */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#25D366] to-[#128C7E] p-7 text-white shadow-2xl">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-bl-full pointer-events-none" />
              <div className="relative flex flex-col sm:flex-row items-center gap-6">

                {/* QR code image */}
                <div className="flex-shrink-0 bg-white rounded-2xl p-3 shadow-xl">
                  <img
                    src="/qr-whatsapp.png"
                    alt="WhatsApp Channel QR"
                    className="w-28 h-28 object-contain rounded-lg"
                  />
                </div>

                <div className="text-center sm:text-left flex-1">
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                    <WhatsAppIcon className="w-6 h-6 text-white" />
                    <h3 className="font-bold text-xl">WhatsApp Channel</h3>
                  </div>
                  <p className="text-green-100 text-sm leading-relaxed mb-4">
                    Join our WhatsApp channel for trip updates, destination highlights, and announcements.
                    Scan the QR code or click below.
                  </p>
                  <a
                    href="https://wa.me/923001234567"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center gap-2 px-5 py-3 bg-white text-green-700 font-bold rounded-xl shadow-lg hover:shadow-white/25 transition-all text-sm"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      Join on WhatsApp
                      <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                    </motion.button>
                  </a>
                </div>
              </div>
            </div>

            {/* Instagram Channel Card */}
            <div className="relative overflow-hidden rounded-3xl p-7 text-white shadow-2xl"
              style={{ background: 'linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)' }}
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-bl-full pointer-events-none" />
              <div className="relative flex flex-col sm:flex-row items-center gap-6">

                {/* QR code image */}
                <div className="flex-shrink-0 bg-white rounded-2xl p-3 shadow-xl">
                  <img
                    src="/qr-instagram.png"
                    alt="Instagram QR"
                    className="w-28 h-28 object-contain rounded-lg"
                  />
                </div>

                <div className="text-center sm:text-left flex-1">
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                    <InstagramIcon className="w-6 h-6 text-white" />
                    <h3 className="font-bold text-xl">Instagram</h3>
                  </div>
                  <p className="text-pink-100 text-sm leading-relaxed mb-1">
                    Follow us for stunning Pakistan travel photography, trip highlights, and behind-the-scenes moments.
                  </p>
                  <p className="text-white font-bold text-sm mb-4">@eduxploreaventure</p>
                  <a
                    href="https://instagram.com/eduxploreaventure"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center gap-2 px-5 py-3 bg-white text-pink-600 font-bold rounded-xl shadow-lg hover:shadow-white/25 transition-all text-sm"
                    >
                      <InstagramIcon className="w-4 h-4" />
                      Follow on Instagram
                      <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                    </motion.button>
                  </a>
                </div>
              </div>
            </div>

            {/* Quick info row */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Response Time', value: '< 24 hrs', color: 'bg-sky-50 border-sky-200 text-sky-700' },
                { label: 'WhatsApp Hours', value: '9 AM – 9 PM', color: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
                { label: 'Languages', value: 'English / Urdu', color: 'bg-amber-50 border-amber-200 text-amber-700' },
                { label: 'Support Days', value: '7 Days / Week', color: 'bg-purple-50 border-purple-200 text-purple-700' },
              ].map(info => (
                <div key={info.label} className={`p-4 rounded-2xl border ${info.color} text-center`}>
                  <p className="font-bold text-base">{info.value}</p>
                  <p className="text-xs mt-0.5 opacity-70">{info.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
