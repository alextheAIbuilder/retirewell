"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", age: "", savings: "", service: "", message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#1C1917]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-16 items-start">
          {/* Left — 2 cols */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <span className="text-[#2563EB] text-sm font-semibold tracking-widest uppercase">Get Started</span>
            <h2
              className="text-4xl md:text-5xl font-semibold text-white mt-3 mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Your Dream Retirement Starts with One Conversation
            </h2>
            <p className="text-stone-400 leading-relaxed mb-8">
              Book a complimentary 30-minute retirement strategy session. No cost, no obligation — just a clear picture of where you stand and what's possible.
            </p>

            <div className="space-y-5 mb-8">
              {[
                { icon: "🎯", title: "Personalized Plan", desc: "No cookie-cutter advice — everything tailored to you" },
                { icon: "🛡️", title: "Fiduciary Obligation", desc: "We are legally bound to act in your best interest" },
                { icon: "📊", title: "Data-Driven Analysis", desc: "Sophisticated modeling of your complete financial picture" },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-10 h-10 bg-[#2563EB]/15 rounded-xl flex items-center justify-center flex-shrink-0 text-lg">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{item.title}</div>
                    <div className="text-stone-500 text-xs">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white/4 border border-white/8 rounded-2xl p-5">
              <div className="text-[#D4AF37] text-sm font-semibold mb-2">📞 Prefer to call?</div>
              <a href="tel:+18005554401" className="text-white text-xl font-semibold hover:text-[#D4AF37] transition-colors" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                (800) 555-4401
              </a>
              <div className="text-stone-500 text-xs mt-1">Mon–Fri 8am–6pm ET</div>
            </div>
          </motion.div>

          {/* Right — 3 cols */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="bg-white/4 backdrop-blur border border-white/10 rounded-3xl p-8 md:p-10">
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
                  <div className="text-5xl mb-4">✨</div>
                  <h3 className="text-3xl font-semibold text-white mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Welcome to RetireWell
                  </h3>
                  <p className="text-stone-400">Your advisor will reach out within 24 hours to schedule your complimentary session.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-2xl font-semibold text-white mb-1" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Book Your Free Strategy Session
                  </h3>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-stone-400 mb-1.5 block">Full Name *</label>
                      <input required type="text" placeholder="Your name" value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-stone-700 text-sm focus:outline-none focus:border-[#2563EB]/50 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-stone-400 mb-1.5 block">Current Age</label>
                      <input type="number" placeholder="e.g. 52" min={18} max={90} value={form.age}
                        onChange={(e) => setForm({ ...form, age: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-stone-700 text-sm focus:outline-none focus:border-[#2563EB]/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-stone-400 mb-1.5 block">Email Address *</label>
                    <input required type="email" placeholder="your@email.com" value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-stone-700 text-sm focus:outline-none focus:border-[#2563EB]/50 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-stone-400 mb-1.5 block">Approximate Retirement Savings</label>
                    <select value={form.savings} onChange={(e) => setForm({ ...form, savings: e.target.value })}
                      className="w-full bg-[#292524] border border-white/10 rounded-xl px-4 py-3 text-stone-300 text-sm focus:outline-none focus:border-[#2563EB]/50 transition-colors"
                    >
                      <option value="">Select range...</option>
                      <option>Less than $100,000</option>
                      <option>$100k – $250k</option>
                      <option>$250k – $500k</option>
                      <option>$500k – $1M</option>
                      <option>$1M – $2M</option>
                      <option>Over $2M</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-stone-400 mb-1.5 block">Primary Area of Interest</label>
                    <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full bg-[#292524] border border-white/10 rounded-xl px-4 py-3 text-stone-300 text-sm focus:outline-none focus:border-[#2563EB]/50 transition-colors"
                    >
                      <option value="">Select a service...</option>
                      <option>401(k) / IRA Planning</option>
                      <option>Social Security Strategy</option>
                      <option>Estate Planning</option>
                      <option>Medicare Guidance</option>
                      <option>Retirement Income Planning</option>
                      <option>Full Retirement Plan</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-stone-400 mb-1.5 block">Anything Else We Should Know?</label>
                    <textarea rows={3} placeholder="Your situation, concerns, or goals..."
                      value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-stone-700 text-sm focus:outline-none focus:border-[#2563EB]/50 transition-colors resize-none"
                    />
                  </div>

                  <button type="submit"
                    className="w-full bg-[#2563EB] hover:bg-[#1d4ed8] text-white py-4 rounded-xl font-bold text-lg transition-all hover:shadow-xl hover:shadow-blue-900/40"
                  >
                    Book My Free Session →
                  </button>

                  <p className="text-xs text-stone-600 text-center">
                    🔒 Confidential. No spam. No obligation. We'll never share your information.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
