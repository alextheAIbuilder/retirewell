"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

function RetirementCountdown() {
  const [currentAge, setCurrentAge] = useState(40);
  const [retirementAge, setRetirementAge] = useState(65);
  const [savings, setSavings] = useState(150000);
  const yearsLeft = Math.max(retirementAge - currentAge, 0);
  const monthsLeft = yearsLeft * 12;
  const projectedSavings = Math.round(savings * Math.pow(1.07, yearsLeft));

  return (
    <div className="bg-white/5 backdrop-blur border border-white/10 rounded-3xl p-8">
      <h3
        className="text-xl font-semibold text-white mb-6"
        style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px" }}
      >
        Your Retirement Countdown
      </h3>

      <div className="space-y-5">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-stone-400">Current Age</span>
            <span className="text-white font-semibold">{currentAge} years</span>
          </div>
          <input
            type="range" min={20} max={64} value={currentAge}
            onChange={(e) => setCurrentAge(Math.min(Number(e.target.value), retirementAge - 1))}
            className="w-full accent-[#2563EB]"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-stone-400">Target Retirement Age</span>
            <span className="text-white font-semibold">{retirementAge} years</span>
          </div>
          <input
            type="range" min={55} max={80} value={retirementAge}
            onChange={(e) => setRetirementAge(Math.max(Number(e.target.value), currentAge + 1))}
            className="w-full accent-[#2563EB]"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-stone-400">Current Savings</span>
            <span className="text-white font-semibold">${savings.toLocaleString()}</span>
          </div>
          <input
            type="range" min={0} max={1000000} step={10000} value={savings}
            onChange={(e) => setSavings(Number(e.target.value))}
            className="w-full accent-[#D4AF37]"
          />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <div className="bg-white/5 rounded-2xl p-4 text-center">
          <div className="text-2xl font-bold text-[#2563EB]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{yearsLeft}</div>
          <div className="text-stone-500 text-xs mt-1">Years Left</div>
        </div>
        <div className="bg-white/5 rounded-2xl p-4 text-center">
          <div className="text-2xl font-bold text-[#2563EB]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{monthsLeft}</div>
          <div className="text-stone-500 text-xs mt-1">Months Left</div>
        </div>
        <div className="bg-white/5 rounded-2xl p-4 text-center">
          <div className="text-xl font-bold text-[#D4AF37]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            ${(projectedSavings / 1000).toFixed(0)}k
          </div>
          <div className="text-stone-500 text-xs mt-1">Projected @ 7%</div>
        </div>
      </div>

      <a href="#contact" className="mt-5 block text-center bg-[#2563EB] hover:bg-[#1d4ed8] text-white py-3.5 rounded-xl font-semibold transition-all text-sm">
        Get My Retirement Plan →
      </a>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: "#1C1917" }}>
      {/* Subtle texture */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(212,175,55,0.8) 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-[#2563EB]/8 to-transparent" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#D4AF37]/8 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-[#2563EB]/10 border border-[#2563EB]/30 rounded-full px-4 py-2 mb-6"
          >
            <span className="w-2 h-2 bg-[#2563EB] rounded-full animate-pulse" />
            <span className="text-[#3b82f6] text-sm font-medium">Fiduciary · Fee-Only · Independent</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-bold leading-tight mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(3rem, 6vw, 5.5rem)", lineHeight: "1.1" }}
          >
            Your Retirement.
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #D4AF37, #F0D060)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Your Rules.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="text-stone-400 text-lg leading-relaxed mb-8 max-w-lg"
          >
            Premium retirement planning built around your life goals. Personalized strategies for 401k, IRA, Social Security, estate, and Medicare — all in one place.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <a
              href="#contact"
              className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-xl hover:shadow-blue-900/40 hover:-translate-y-0.5"
            >
              Start Planning Free
            </a>
            <a
              href="#quiz"
              className="border border-white/20 hover:border-[#D4AF37]/60 text-white hover:text-[#D4AF37] px-8 py-4 rounded-xl font-semibold text-lg transition-all"
            >
              Readiness Quiz
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-3 gap-4"
          >
            {[
              { label: "Assets Managed", value: "$2.8B+" },
              { label: "Clients Served", value: "4,200+" },
              { label: "Avg Return Boost", value: "2.4%" },
            ].map((stat) => (
              <div key={stat.label} className="border-l-2 border-[#2563EB] pl-4">
                <div
                  className="text-2xl font-bold text-white"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {stat.value}
                </div>
                <div className="text-stone-500 text-xs">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — interactive calculator */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <RetirementCountdown />
        </motion.div>
      </div>
    </section>
  );
}
