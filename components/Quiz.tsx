"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const questions = [
  {
    q: "How old are you?",
    options: ["Under 40", "40–50", "51–60", "Over 60"],
    scores: [4, 3, 2, 1],
  },
  {
    q: "How much have you saved for retirement so far?",
    options: ["Less than $50k", "$50k–$250k", "$250k–$1M", "Over $1M"],
    scores: [1, 2, 3, 4],
  },
  {
    q: "Do you have a written retirement plan?",
    options: ["No plan at all", "Vague idea only", "Basic plan", "Detailed plan"],
    scores: [1, 2, 3, 4],
  },
  {
    q: "How would you describe your investment risk tolerance?",
    options: ["Very conservative", "Moderately conservative", "Moderate growth", "Aggressive growth"],
    scores: [2, 3, 3, 4],
  },
  {
    q: "Do you know your projected Social Security benefit?",
    options: ["No idea", "Rough estimate", "Have checked SSA", "Fully optimized strategy"],
    scores: [1, 2, 3, 4],
  },
];

function getResult(score: number) {
  if (score <= 8) return {
    level: "Early Stage",
    color: "#ef4444",
    icon: "🌱",
    msg: "You're in the early stages of retirement planning. Now is the perfect time to start — the sooner you build your foundation, the better your retirement will be.",
  };
  if (score <= 13) return {
    level: "Building Momentum",
    color: "#f59e0b",
    icon: "📈",
    msg: "You've made a good start! With focused planning and smart strategies, you can significantly improve your retirement outlook over the next few years.",
  };
  if (score <= 17) return {
    level: "On Track",
    color: "#2563EB",
    icon: "🎯",
    msg: "You're doing well! A few strategic adjustments in Social Security timing, tax efficiency, and portfolio allocation could add tens of thousands to your nest egg.",
  };
  return {
    level: "Retirement Ready",
    color: "#D4AF37",
    icon: "🏆",
    msg: "Excellent! You're in great shape. Let's fine-tune your strategy for maximum tax efficiency and sustainable income throughout your retirement.",
  };
}

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (score: number) => {
    const newAnswers = [...answers, score];
    setAnswers(newAnswers);
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      setFinished(true);
    }
  };

  const reset = () => {
    setCurrent(0);
    setAnswers([]);
    setFinished(false);
  };

  const totalScore = answers.reduce((a, b) => a + b, 0);
  const result = getResult(totalScore);
  const progress = ((current) / questions.length) * 100;

  return (
    <section id="quiz" className="py-24 bg-gradient-to-b from-[#1C1917] to-[#292524]">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-[#D4AF37] text-sm font-semibold tracking-widest uppercase">Readiness Assessment</span>
          <h2
            className="text-4xl md:text-5xl font-semibold text-white mt-3 mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Are You Retirement Ready?
          </h2>
          <p className="text-stone-400 text-lg">5 quick questions to assess where you stand and what you need.</p>
        </motion.div>

        <div className="bg-white/4 backdrop-blur border border-white/10 rounded-3xl p-8 md:p-10">
          <AnimatePresence mode="wait">
            {!finished ? (
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.25 }}
              >
                {/* Progress */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-stone-500 text-sm">Question {current + 1} of {questions.length}</span>
                  <span className="text-stone-500 text-sm">{Math.round(progress)}% complete</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full mb-8">
                  <div
                    className="h-1.5 bg-[#2563EB] rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <h3
                  className="text-2xl md:text-3xl font-semibold text-white mb-8"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {questions[current].q}
                </h3>

                <div className="space-y-3">
                  {questions[current].options.map((opt, i) => (
                    <button
                      key={opt}
                      onClick={() => handleAnswer(questions[current].scores[i])}
                      className="w-full text-left bg-white/5 hover:bg-[#2563EB]/20 border border-white/10 hover:border-[#2563EB]/50 rounded-xl px-6 py-4 text-stone-200 hover:text-white transition-all group"
                    >
                      <span className="text-stone-500 group-hover:text-[#2563EB] mr-3 text-sm font-semibold">
                        {String.fromCharCode(65 + i)}.
                      </span>
                      {opt}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div className="text-5xl mb-4">{result.icon}</div>
                <div
                  className="text-sm font-semibold tracking-widest uppercase mb-2"
                  style={{ color: result.color }}
                >
                  Your Readiness Level
                </div>
                <h3
                  className="text-4xl font-bold text-white mb-4"
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: result.color }}
                >
                  {result.level}
                </h3>
                <p className="text-stone-400 text-base leading-relaxed mb-8 max-w-lg mx-auto">{result.msg}</p>

                <div className="bg-white/5 rounded-2xl p-5 mb-8">
                  <div className="text-stone-500 text-sm mb-1">Your Score</div>
                  <div className="text-4xl font-bold" style={{ fontFamily: "'Cormorant Garamond', serif", color: result.color }}>
                    {totalScore} / 20
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href="#contact"
                    className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white px-8 py-4 rounded-xl font-semibold transition-all"
                  >
                    Get My Free Retirement Plan
                  </a>
                  <button
                    onClick={reset}
                    className="border border-white/20 hover:border-white/40 text-stone-400 hover:text-white px-8 py-4 rounded-xl font-semibold transition-all"
                  >
                    Retake Quiz
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
