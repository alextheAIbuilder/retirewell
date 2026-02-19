"use client";
import { motion } from "framer-motion";

const services = [
  {
    icon: "💼",
    title: "401(k) Optimization",
    desc: "Maximize your employer match, optimize contribution levels, and select the right fund mix for your timeline and risk tolerance.",
    features: ["Contribution Strategy", "Fund Selection", "Employer Match", "Roth vs Traditional"],
    color: "#2563EB",
  },
  {
    icon: "📊",
    title: "IRA Planning",
    desc: "Traditional, Roth, SEP, and SIMPLE IRA strategies. We help you choose, convert, and maximize these powerful retirement vehicles.",
    features: ["Roth Conversions", "Backdoor Roth IRA", "SEP-IRA for Self-Employed", "RMD Planning"],
    color: "#D4AF37",
  },
  {
    icon: "🏛️",
    title: "Social Security",
    desc: "Claiming timing can mean $100k+ difference in lifetime benefits. We model every scenario to find your optimal strategy.",
    features: ["Claiming Strategy", "Spousal Benefits", "Break-Even Analysis", "Tax Minimization"],
    color: "#2563EB",
  },
  {
    icon: "⚖️",
    title: "Estate Planning",
    desc: "Protect your legacy and ensure your wealth transfers to the people and causes you care about — with minimal taxes and zero court delays.",
    features: ["Trust Structures", "Beneficiary Review", "Estate Tax Planning", "Power of Attorney"],
    color: "#D4AF37",
  },
  {
    icon: "🏥",
    title: "Medicare Guidance",
    desc: "Navigate Medicare enrollment, compare plan options, and integrate healthcare costs into your retirement income strategy.",
    features: ["Parts A, B, C & D", "Medigap Plans", "IRMAA Planning", "HSA Integration"],
    color: "#2563EB",
  },
  {
    icon: "📈",
    title: "Income Planning",
    desc: "Build a sustainable income stream from all your assets — guaranteed income, portfolio withdrawals, and tax-efficient distributions.",
    features: ["Withdrawal Strategy", "Annuity Analysis", "Tax-Efficient Income", "Inflation Protection"],
    color: "#D4AF37",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#1C1917] relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#2563EB]/4 to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#2563EB] text-sm font-semibold tracking-widest uppercase">Comprehensive Services</span>
          <h2
            className="text-5xl md:text-6xl font-semibold text-white mt-3 mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Everything Your{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #D4AF37, #F0D060)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Retirement Needs
            </span>
          </h2>
          <p className="text-stone-400 text-lg max-w-2xl mx-auto">
            A holistic approach to retirement planning — coordinated across every dimension of your financial life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group bg-white/4 backdrop-blur border border-white/8 rounded-2xl p-7 hover:border-[#2563EB]/30 transition-all duration-300 cursor-pointer"
            >
              <div
                className="text-3xl mb-4 w-14 h-14 rounded-xl flex items-center justify-center"
                style={{ background: `${svc.color}15`, border: `1px solid ${svc.color}25` }}
              >
                {svc.icon}
              </div>
              <h3
                className="text-2xl font-semibold text-white mb-3 group-hover:text-[#D4AF37] transition-colors"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {svc.title}
              </h3>
              <p className="text-stone-400 text-sm leading-relaxed mb-5">{svc.desc}</p>
              <ul className="space-y-1.5">
                {svc.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-stone-300">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: svc.color }} />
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
