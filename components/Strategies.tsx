"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const strategies = [
  {
    name: "Conservative Income",
    risk: "Low Risk",
    riskColor: "#22c55e",
    allocation: { bonds: 60, stocks: 25, alternatives: 10, cash: 5 },
    targetReturn: "4–5%",
    ideal: "5–10 years to retirement or in retirement",
    desc: "Capital preservation with steady income. Designed to protect wealth while generating consistent returns.",
    features: ["Bond-heavy portfolio", "Dividend stocks", "Treasury securities", "Low volatility"],
  },
  {
    name: "Balanced Growth",
    risk: "Moderate Risk",
    riskColor: "#f59e0b",
    allocation: { bonds: 35, stocks: 50, alternatives: 10, cash: 5 },
    targetReturn: "6–8%",
    ideal: "10–20 years to retirement",
    desc: "The sweet spot between growth and stability. Historically one of the most effective long-term strategies.",
    features: ["Diversified equities", "International exposure", "REITs allocation", "Rebalancing discipline"],
    featured: true,
  },
  {
    name: "Aggressive Accumulation",
    risk: "Higher Risk",
    riskColor: "#ef4444",
    allocation: { bonds: 10, stocks: 75, alternatives: 12, cash: 3 },
    targetReturn: "8–12%",
    ideal: "20+ years to retirement",
    desc: "Maximum growth potential for long time horizons. Designed to build substantial wealth over decades.",
    features: ["Growth equities", "Small-cap exposure", "Global diversification", "Higher tolerance needed"],
  },
];

export default function Strategies() {
  const [selected, setSelected] = useState(1);

  return (
    <section id="strategies" className="py-24 bg-[#1C1917]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#2563EB] text-sm font-semibold tracking-widest uppercase">Portfolio Strategies</span>
          <h2
            className="text-5xl md:text-6xl font-semibold text-white mt-3 mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Built for Your{" "}
            <span
              style={{
                background: "linear-gradient(135deg,#D4AF37,#F0D060)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Timeline
            </span>
          </h2>
          <p className="text-stone-400 text-lg max-w-2xl mx-auto">
            We match your portfolio to your life stage. Every strategy is personalized and rebalanced quarterly.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {strategies.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelected(i)}
              className={`rounded-2xl p-7 cursor-pointer transition-all relative ${
                selected === i
                  ? "bg-[#2563EB]/15 border-2 border-[#2563EB]/60"
                  : "bg-white/4 border border-white/10 hover:border-white/20"
              } ${s.featured ? "ring-1 ring-[#D4AF37]/30" : ""}`}
            >
              {s.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#D4AF37] text-[#1C1917] text-xs font-bold px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              <div className="flex items-start justify-between mb-4">
                <h3
                  className="text-2xl font-semibold text-white"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {s.name}
                </h3>
                <span className="text-xs px-3 py-1 rounded-full font-semibold" style={{ background: `${s.riskColor}20`, color: s.riskColor, border: `1px solid ${s.riskColor}30` }}>
                  {s.risk}
                </span>
              </div>

              <p className="text-stone-400 text-sm leading-relaxed mb-4">{s.desc}</p>

              <div className="mb-4">
                <div className="text-xs text-stone-500 uppercase tracking-wider mb-2">Allocation</div>
                <div className="flex h-3 rounded-full overflow-hidden gap-0.5">
                  <div className="bg-[#2563EB] transition-all" style={{ width: `${s.allocation.stocks}%` }} title={`Stocks ${s.allocation.stocks}%`} />
                  <div className="bg-[#D4AF37]" style={{ width: `${s.allocation.bonds}%` }} title={`Bonds ${s.allocation.bonds}%`} />
                  <div className="bg-stone-400" style={{ width: `${s.allocation.alternatives}%` }} title={`Alternatives ${s.allocation.alternatives}%`} />
                  <div className="bg-stone-600" style={{ width: `${s.allocation.cash}%` }} title={`Cash ${s.allocation.cash}%`} />
                </div>
                <div className="flex justify-between text-xs text-stone-600 mt-1">
                  <span>Stocks {s.allocation.stocks}%</span>
                  <span>Bonds {s.allocation.bonds}%</span>
                  <span>Alt {s.allocation.alternatives}%</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-white/5 rounded-xl p-3">
                  <div className="text-xs text-stone-500 mb-1">Target Return</div>
                  <div className="text-white font-bold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{s.targetReturn}</div>
                </div>
                <div className="bg-white/5 rounded-xl p-3">
                  <div className="text-xs text-stone-500 mb-1">Ideal For</div>
                  <div className="text-white text-xs leading-tight">{s.ideal}</div>
                </div>
              </div>

              <ul className="space-y-1">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-stone-400">
                    <span className="w-1 h-1 bg-[#2563EB] rounded-full" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
