"use client";
import { motion } from "framer-motion";

const stories = [
  {
    name: "Richard & Susan M.",
    age: "Retired at 62",
    text: "We were worried we couldn't retire before 70. RetireWell restructured our Social Security claiming strategy and 401k withdrawals — we retired 8 years early with full confidence.",
    outcome: "Retired 8 years early",
    savings: "$340k more in lifetime benefits",
    initials: "RM",
    color: "#2563EB",
  },
  {
    name: "Patricia L.",
    age: "Widowed, 58",
    text: "After losing my husband, I was completely lost financially. Sophia helped me understand survivor benefits, reposition his IRA, and build a sustainable income plan just for me.",
    outcome: "Full financial independence",
    savings: "$4,200/mo sustainable income",
    initials: "PL",
    color: "#D4AF37",
  },
  {
    name: "David K.",
    age: "Small Business Owner, 55",
    text: "I had $2M in my business but almost nothing in retirement accounts. James helped me set up a Solo 401k and defined benefit plan that's tax-efficient and now fully funded.",
    outcome: "Fully funded retirement",
    savings: "$180k/yr in tax savings",
    initials: "DK",
    color: "#2563EB",
  },
  {
    name: "The Nguyen Family",
    age: "Dual-income, 48",
    text: "Two incomes, three kids, college planning AND retirement. RetireWell created a roadmap that handles everything — and we're actually ahead of schedule.",
    outcome: "On track to retire at 60",
    savings: "100% retirement funded",
    initials: "NF",
    color: "#D4AF37",
  },
  {
    name: "Frank B.",
    age: "Federal Employee, 61",
    text: "Federal pension + TSP + Social Security — I had no idea how to coordinate all three. RetireWell created an exact sequence that maximizes every dollar.",
    outcome: "Optimized federal benefits",
    savings: "$6,800/mo retirement income",
    initials: "FB",
    color: "#2563EB",
  },
  {
    name: "Nancy & Tom A.",
    age: "Retired, 68",
    text: "Already retired but we were drawing down too fast. James restructured our portfolio to a sustainable withdrawal rate and added annuity income. Now we sleep at night.",
    outcome: "Portfolio now sustainable",
    savings: "30+ year income projection",
    initials: "NA",
    color: "#D4AF37",
  },
];

export default function SuccessStories() {
  return (
    <section className="py-24 bg-[#1C1917]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#2563EB] text-sm font-semibold tracking-widest uppercase">Client Stories</span>
          <h2
            className="text-5xl md:text-6xl font-semibold text-white mt-3 mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Retirements We've{" "}
            <span
              style={{
                background: "linear-gradient(135deg,#D4AF37,#F0D060)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Transformed
            </span>
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="flex text-[#D4AF37]">★★★★★</div>
            <span className="text-white font-medium">4.9/5</span>
            <span className="text-stone-400">— 1,200+ Google Reviews</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stories.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="bg-white/4 border border-white/8 rounded-2xl p-6 hover:border-[#D4AF37]/20 transition-all"
            >
              <div className="flex text-[#D4AF37] text-sm mb-3">★★★★★</div>
              <p className="text-stone-300 text-sm leading-relaxed mb-5 italic">"{s.text}"</p>
              <div className="border-t border-white/8 pt-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ background: s.color }}
                    >
                      {s.initials}
                    </div>
                    <div>
                      <div className="text-white text-sm font-semibold">{s.name}</div>
                      <div className="text-stone-500 text-xs">{s.age}</div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="text-xs bg-[#2563EB]/15 border border-[#2563EB]/30 text-[#3b82f6] px-2.5 py-1 rounded-full">
                    {s.outcome}
                  </span>
                  <span className="text-xs bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] px-2.5 py-1 rounded-full">
                    {s.savings}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
