"use client";
import { motion } from "framer-motion";

const advisors = [
  {
    name: "Dr. Caroline Hayes, CFP®",
    title: "Founding Partner & Chief Retirement Strategist",
    bio: "25 years in retirement planning. Author of 'The Confident Retirement.' Former Senior Advisor at Vanguard's Personal Advisor Services.",
    initials: "CH",
    color: "#2563EB",
    credentials: ["CFP®", "CRPC®", "Ph.D. Financial Planning"],
    specialties: ["Social Security Optimization", "Estate Planning", "Medicare Strategy"],
    clients: "1,200+ clients",
  },
  {
    name: "James Whitfield, CFA",
    title: "Director of Portfolio Management",
    bio: "Former institutional portfolio manager with $800M AUM experience. Specializes in sustainable income strategies for retirees.",
    initials: "JW",
    color: "#D4AF37",
    credentials: ["CFA", "CFP®", "MBA"],
    specialties: ["Portfolio Strategy", "Risk Management", "Asset Allocation"],
    clients: "$1.2B managed",
  },
  {
    name: "Sophia Chen, CFP®",
    title: "Senior Retirement Income Advisor",
    bio: "Specialist in helping women navigate retirement, divorce financial planning, and late-start retirement strategies. 17 years experience.",
    initials: "SC",
    color: "#2563EB",
    credentials: ["CFP®", "CDFA®", "RICP®"],
    specialties: ["401k Rollovers", "IRA Strategies", "Income Planning"],
    clients: "800+ clients",
  },
];

export default function Advisors() {
  return (
    <section id="advisors" className="py-24 bg-gradient-to-b from-[#292524] to-[#1C1917]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase">Meet Your Advisors</span>
          <h2
            className="text-5xl md:text-6xl font-semibold text-white mt-3 mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Fiduciaries Who Put{" "}
            <span className="text-[#2563EB]">You First</span>
          </h2>
          <p className="text-stone-400 text-lg max-w-2xl mx-auto">
            Our advisors are fiduciaries — legally obligated to act in your best interest, always.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {advisors.map((a, i) => (
            <motion.div
              key={a.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-white/4 border border-white/8 rounded-3xl p-8 hover:border-[#2563EB]/30 transition-all group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold text-white flex-shrink-0"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "26px", background: `linear-gradient(135deg, ${a.color}, ${a.color}99)` }}
                >
                  {a.initials}
                </div>
                <div>
                  <div className="text-xs bg-white/10 text-stone-300 px-3 py-1 rounded-full mb-2 inline-block">
                    {a.clients}
                  </div>
                </div>
              </div>

              <h3
                className="text-xl font-semibold text-white mb-1"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {a.name}
              </h3>
              <p className="text-stone-500 text-sm mb-2">{a.title}</p>

              <div className="flex gap-1 mb-4 flex-wrap">
                {a.credentials.map((c) => (
                  <span
                    key={c}
                    className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{ background: `${a.color}15`, color: a.color, border: `1px solid ${a.color}30` }}
                  >
                    {c}
                  </span>
                ))}
              </div>

              <p className="text-stone-400 text-sm leading-relaxed mb-5">{a.bio}</p>

              <div>
                <p className="text-xs text-stone-600 uppercase tracking-wider mb-2">Specialties</p>
                <div className="space-y-1.5">
                  {a.specialties.map((s) => (
                    <div key={s} className="flex items-center gap-2 text-sm text-stone-300">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: a.color }} />
                      {s}
                    </div>
                  ))}
                </div>
              </div>

              <a href="#contact" className="mt-6 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all" style={{ color: a.color }}>
                Schedule Meeting
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
