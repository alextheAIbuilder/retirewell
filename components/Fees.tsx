"use client";
import { motion } from "framer-motion";

const tiers = [
  {
    name: "Essentials",
    price: "$250/yr",
    aum: "Under $250k",
    desc: "Perfect for those just getting started on their retirement journey.",
    features: [
      "Annual retirement review",
      "Retirement readiness assessment",
      "401k allocation guidance",
      "Email support",
      "Educational resources",
    ],
    cta: "Get Started",
    color: "#2563EB",
  },
  {
    name: "Wealth Builder",
    price: "0.75% AUM",
    aum: "$250k–$2M",
    desc: "Full-service retirement planning for those building serious wealth.",
    features: [
      "Everything in Essentials",
      "Quarterly portfolio reviews",
      "Social Security optimization",
      "Tax-efficient withdrawal strategy",
      "Estate planning coordination",
      "Priority advisor access",
      "Annual in-person meeting",
    ],
    cta: "Most Popular",
    color: "#D4AF37",
    featured: true,
  },
  {
    name: "Premium",
    price: "0.50% AUM",
    aum: "$2M+",
    desc: "White-glove service for high-net-worth individuals and families.",
    features: [
      "Everything in Wealth Builder",
      "Dedicated primary advisor",
      "Monthly check-ins",
      "Family financial planning",
      "Tax loss harvesting",
      "Charitable giving strategies",
      "Business succession planning",
      "Next-gen wealth transfer",
    ],
    cta: "Contact Us",
    color: "#2563EB",
  },
];

export default function Fees() {
  return (
    <section id="fees" className="py-24 bg-gradient-to-b from-[#1C1917] to-[#292524]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase">Fee Transparency</span>
          <h2
            className="text-5xl md:text-6xl font-semibold text-white mt-3 mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Simple, Transparent{" "}
            <span className="text-[#2563EB]">Pricing</span>
          </h2>
          <p className="text-stone-400 text-lg max-w-2xl mx-auto">
            Fee-only advisory. No commissions, no conflicts, no hidden charges. You know exactly what you pay and why.
          </p>

          <div className="inline-flex items-center gap-2 bg-[#2563EB]/10 border border-[#2563EB]/30 rounded-full px-5 py-2.5 mt-4">
            <span className="text-[#3b82f6] text-sm">🛡️ Fiduciary Standard — We are legally required to act in your best interest</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-3xl p-8 relative ${
                t.featured
                  ? "bg-gradient-to-b from-[#D4AF37]/15 to-[#D4AF37]/5 border-2 border-[#D4AF37]/50"
                  : "bg-white/4 border border-white/10"
              }`}
            >
              {t.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#D4AF37] text-[#1C1917] text-xs font-bold px-5 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-white mb-1" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {t.name}
                </h3>
                <p className="text-stone-400 text-sm mb-4">{t.desc}</p>
                <div className="text-4xl font-bold mb-1" style={{ fontFamily: "'Cormorant Garamond', serif", color: t.color }}>
                  {t.price}
                </div>
                <div className="text-stone-500 text-sm">{t.aum} in assets</div>
              </div>

              <ul className="space-y-3 mb-8">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-stone-300">
                    <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs"
                      style={{ background: `${t.color}20`, color: t.color }}>
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block text-center py-3.5 rounded-xl font-semibold transition-all text-sm ${
                  t.featured
                    ? "bg-[#D4AF37] hover:bg-[#A98B2A] text-[#1C1917]"
                    : "bg-white/8 hover:bg-white/15 text-white border border-white/10"
                }`}
              >
                {t.cta}
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 text-center text-stone-500 text-sm"
        >
          All fees are fully disclosed. No product commissions. No revenue sharing. Just objective advice.{" "}
          <a href="#contact" className="text-[#2563EB] hover:underline">Questions? Ask us anything.</a>
        </motion.div>
      </div>
    </section>
  );
}
