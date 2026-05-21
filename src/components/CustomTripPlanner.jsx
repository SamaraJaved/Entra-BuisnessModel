import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart, CheckCircle, Calendar,
  Users, X, Plus, MessageCircle, Star
} from 'lucide-react';
import { categories } from '../data/categories';
import { availableTrips } from '../data/trips';

const facilities = [
  'Transport', 'Local Guide', 'Instructor', 'Meals',
  'Photography', 'Accommodation', 'First Aid Support', 'Educational Material',
];

const initForm = {
  name: '', email: '', phone: '',
  date: '', people: '1', category: '', destination: '',
  facilities: [], requirements: '',
};

export default function CustomTripPlanner() {
  const [form, setForm] = useState(initForm);
  const [cart, setCart] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const allDestinations = form.category
    ? categories.find(c => c.title === form.category)?.destinations || []
    : [];

  const toggleFacility = (f) => {
    setForm(prev => ({
      ...prev,
      facilities: prev.facilities.includes(f)
        ? prev.facilities.filter(x => x !== f)
        : [...prev.facilities, f],
    }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.phone.trim()) e.phone = 'Phone is required';
    if (!form.date) e.date = 'Date is required';
    if (!form.category) e.category = 'Select a category';
    if (!form.destination) e.destination = 'Select a destination';
    return e;
  };

  const addToCart = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    const item = { id: Date.now(), ...form };
    setCart(prev => [...prev, item]);
    setForm(initForm);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));

  const submitRequest = () => {
    if (cart.length === 0) return;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 8000);
  };

  return (
    <section id="custom-trip" className="py-24 px-4 sm:px-6 bg-[#faf8f3]">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-amber-100 text-amber-800 rounded-full text-sm font-semibold tracking-widest uppercase mb-4">
            Plan Your Journey
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-stone-800 mb-4">
            Customize Your Trip
          </h2>
          <p className="text-stone-500 max-w-2xl mx-auto text-lg">
            Design a personalized educational adventure — choose your destination, dates, facilities, and more.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-amber-500 to-orange-400 mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">

          {/* ── Trip Request Form ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3 bg-white rounded-3xl shadow-xl border border-stone-100 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-green-700 to-teal-600 px-8 py-6">
              <h3 className="text-white font-bold text-xl">Trip Request Form</h3>
              <p className="text-green-100 text-sm mt-1">Fill in your preferences — we'll tailor the experience.</p>
            </div>

            <div className="p-6 sm:p-8 space-y-5">

              {/* Name + Email */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    placeholder="Your full name"
                    className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-400' : 'border-stone-200'} focus:outline-none focus:ring-2 focus:ring-teal-400 text-sm bg-stone-50`}
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-1.5">Email *</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                    placeholder="your@email.com"
                    className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-400' : 'border-stone-200'} focus:outline-none focus:ring-2 focus:ring-teal-400 text-sm bg-stone-50`}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>

              {/* Phone + Date */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-1.5">Phone Number *</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                    placeholder="+92 300 0000000"
                    className={`w-full px-4 py-3 rounded-xl border ${errors.phone ? 'border-red-400' : 'border-stone-200'} focus:outline-none focus:ring-2 focus:ring-teal-400 text-sm bg-stone-50`}
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-1.5">Preferred Date *</label>
                  <input
                    type="date"
                    value={form.date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.date ? 'border-red-400' : 'border-stone-200'} focus:outline-none focus:ring-2 focus:ring-teal-400 text-sm bg-stone-50`}
                  />
                  {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
                </div>
              </div>

              {/* People + Category */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-1.5">Number of People</label>
                  <input
                    type="number"
                    min="1"
                    max="200"
                    value={form.people}
                    onChange={e => setForm(p => ({ ...p, people: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-teal-400 text-sm bg-stone-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-1.5">Select Category *</label>
                  <select
                    value={form.category}
                    onChange={e => setForm(p => ({ ...p, category: e.target.value, destination: '' }))}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.category ? 'border-red-400' : 'border-stone-200'} focus:outline-none focus:ring-2 focus:ring-teal-400 text-sm bg-stone-50`}
                  >
                    <option value="">-- Choose Category --</option>
                    {categories.map(c => <option key={c.id} value={c.title}>{c.title}</option>)}
                  </select>
                  {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
                </div>
              </div>

              {/* Destination */}
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-1.5">Select Destination *</label>
                <select
                  value={form.destination}
                  onChange={e => setForm(p => ({ ...p, destination: e.target.value }))}
                  disabled={!form.category}
                  className={`w-full px-4 py-3 rounded-xl border ${errors.destination ? 'border-red-400' : 'border-stone-200'} focus:outline-none focus:ring-2 focus:ring-teal-400 text-sm bg-stone-50 disabled:opacity-50`}
                >
                  <option value="">{form.category ? '-- Choose Destination --' : '-- Select category first --'}</option>
                  {allDestinations.map((d, i) => (
                    <option key={i} value={d.name}>{d.name}</option>
                  ))}
                </select>
                {errors.destination && <p className="text-red-500 text-xs mt-1">{errors.destination}</p>}
              </div>

              {/* Facilities */}
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-2.5">Preferred Facilities</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {facilities.map(f => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => toggleFacility(f)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                        form.facilities.includes(f)
                          ? 'bg-teal-600 text-white border-teal-600 shadow-md'
                          : 'bg-stone-50 text-stone-600 border-stone-200 hover:border-teal-400 hover:text-teal-700'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
                {form.facilities.length > 0 && (
                  <p className="text-xs text-teal-600 mt-2 font-medium">
                    {form.facilities.length} facilit{form.facilities.length > 1 ? 'ies' : 'y'} selected
                  </p>
                )}
              </div>

              {/* Special requirements */}
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-1.5">Special Requirements</label>
                <textarea
                  value={form.requirements}
                  onChange={e => setForm(p => ({ ...p, requirements: e.target.value }))}
                  placeholder="Any dietary needs, accessibility requirements, academic focus areas, etc."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-teal-400 text-sm bg-stone-50 resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={addToCart}
                className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-green-600 to-teal-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all text-base"
              >
                <Plus className="w-5 h-5" />
                Add to Trip Plan
              </motion.button>
            </div>
          </motion.div>

          {/* ── Right: Featured Trips + Cart ── */}
          <div className="lg:col-span-2 space-y-6">

            {/* Featured trips */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="bg-white rounded-3xl shadow-lg border border-stone-100 overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-stone-100 flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-500" />
                <h3 className="font-bold text-stone-800">Featured Trips</h3>
              </div>
              <div className="p-4 space-y-3 max-h-80 overflow-y-auto scrollbar-hide">
                {availableTrips.map(trip => (
                  <div
                    key={trip.id}
                    className="flex gap-3 p-3 rounded-xl border border-stone-100 hover:border-teal-200 hover:bg-teal-50/40 transition-all cursor-default group"
                  >
                    <img
                      src={trip.image}
                      alt={trip.place}
                      className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-stone-800 text-xs leading-tight mb-1 group-hover:text-teal-700 transition-colors">
                        {trip.place}
                      </p>
                      <div className="flex items-center gap-1 text-stone-400 text-xs mb-2">
                        <Calendar className="w-3 h-3" />
                        <span>{trip.date}</span>
                        <span className="mx-1">·</span>
                        <span>{trip.duration}</span>
                      </div>
                      <button
                        onClick={() => {
                          setForm(prev => ({
                            ...prev,
                            category: trip.category,
                            destination: trip.place,
                            date: trip.date,
                            facilities: trip.facilities,
                          }));
                        }}
                        className="text-xs px-2.5 py-1 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-semibold"
                      >
                        Use This Trip
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Cart */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="bg-white rounded-3xl shadow-lg border border-stone-100 overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-green-700" />
                  <h3 className="font-bold text-stone-800">Trip Cart</h3>
                </div>
                {cart.length > 0 && (
                  <span className="w-6 h-6 bg-green-600 text-white rounded-full text-xs font-bold flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </div>

              <div className="p-4">
                <AnimatePresence>
                  {cart.length === 0 ? (
                    <div className="text-center py-10 text-stone-400">
                      <ShoppingCart className="w-10 h-10 mx-auto mb-2 opacity-30" />
                      <p className="text-sm">No trips added yet.</p>
                      <p className="text-xs mt-1">Fill the form and click "Add to Trip Plan".</p>
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-64 overflow-y-auto scrollbar-hide">
                      {cart.map(item => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, scale: 0.95, y: -10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.9, x: 20 }}
                          transition={{ duration: 0.3 }}
                          className="p-3 bg-stone-50 rounded-xl border border-stone-200 relative"
                        >
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="absolute top-2 right-2 w-6 h-6 bg-red-100 hover:bg-red-200 text-red-600 rounded-full flex items-center justify-center transition-colors"
                          >
                            <X className="w-3 h-3" />
                          </button>
                          <p className="font-semibold text-stone-800 text-xs pr-7 mb-1">{item.destination}</p>
                          <div className="flex items-center gap-2 text-stone-500 text-xs mb-1 flex-wrap">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />{item.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-3 h-3" />{item.people} pax
                            </span>
                          </div>
                          {item.facilities.length > 0 && (
                            <p className="text-xs text-stone-400">
                              {item.facilities.join(', ')}
                            </p>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  )}
                </AnimatePresence>

                {cart.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-stone-200">
                    <AnimatePresence>
                      {submitted ? (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className="bg-green-50 border border-green-200 rounded-xl p-4 text-center"
                        >
                          <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                          <p className="text-green-800 font-bold text-sm mb-1">Trip Request Prepared!</p>
                          <p className="text-green-600 text-xs leading-relaxed mb-3">
                            Please contact us on WhatsApp to confirm your booking.
                          </p>
                          <a
                            href="https://wa.me/923001234567"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-green-600 text-white rounded-xl text-xs font-bold hover:bg-green-700 transition-colors"
                          >
                            <MessageCircle className="w-4 h-4" />
                            Open WhatsApp
                          </a>
                        </motion.div>
                      ) : (
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={submitRequest}
                          className="w-full py-3.5 bg-gradient-to-r from-green-600 to-teal-600 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all text-sm"
                        >
                          Submit Trip Request
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
