'use client';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Sparkles, TrendingUp, Users, BookOpen } from 'lucide-react';

const floatingCards = [
  { icon: TrendingUp, label: '10K+ Trained', color: '#1a6fe8', delay: 0 },
  { icon: Users, label: '200+ Sessions', color: '#22c55e', delay: 0.3 },
  { icon: BookOpen, label: '5K+ Learners', color: '#f59e0b', delay: 0.6 },
];

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50" />

      {/* Animated blobs */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, #1a6fe8, #2979ff)' }}
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 left-1/3 w-64 h-64 rounded-full opacity-15"
        style={{ background: 'radial-gradient(circle, #60a5fa, #93c5fd)' }}
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -20, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        className="absolute top-1/3 left-1/4 w-48 h-48 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #818cf8, #a5b4fc)' }}
        animate={{
          scale: [1, 1.4, 1],
          rotate: [0, 180, 360],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-blue-400 opacity-20"
          style={{
            width: Math.random() * 10 + 5,
            height: Math.random() * 10 + 5,
            left: `${10 + i * 12}%`,
            top: `${20 + (i % 3) * 20}%`,
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.5,
          }}
        />
      ))}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6"
            >
              <Sparkles size={14} />
              Enterprise Learning Solutions
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.05] mb-6"
            >
              Next-Gen{' '}
              <span className="gradient-text">Expertise</span>
              <br />
              For Your{' '}
              <span className="gradient-text">Enterprise</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg text-gray-600 mb-8 leading-relaxed max-w-md"
            >
              Cultivate high-performance teams through expert learning. Transform your workforce with industry-leading programs.
            </motion.p>

            {/* Checklist */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              {['Tailored Solutions', 'Industry Insights', 'Expert Guidance'].map((item, i) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-blue-600 flex-shrink-0" />
                  <span className="text-gray-700 font-medium text-sm">{item}</span>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const el = document.querySelector('#contact');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary px-8 py-4 rounded-2xl text-white font-bold text-base flex items-center gap-2 shadow-lg shadow-blue-200"
              >
                Enquire Now
                <ArrowRight size={18} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const el = document.querySelector('#how-it-works');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-4 rounded-2xl font-bold text-base border-2 border-blue-200 text-blue-700 hover:bg-blue-50 transition-all flex items-center gap-2"
              >
                How It Works
              </motion.button>
            </motion.div>

            {/* Wave bars decoration */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-10 flex items-center gap-3"
            >
              <div className="flex">
                <span className="wave-bar" />
                <span className="wave-bar" />
                <span className="wave-bar" />
                <span className="wave-bar" />
                <span className="wave-bar" />
              </div>
              <span className="text-xs text-gray-400 font-medium">Trusted by 200+ enterprises</span>
            </motion.div>
          </div>

          {/* Right - Hero Visual */}
          <div className="relative">
            {/* Main card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-200/50"
              style={{ background: 'linear-gradient(135deg, #e8f0fe, #f0f4ff)' }}
            >
              <div className="aspect-[4/3] relative flex items-end justify-end p-4">
                {/* Decorative circles */}
                <motion.div
                  className="absolute top-6 left-6 w-32 h-32 rounded-full border-4 border-blue-200/50"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                />
                <motion.div
                  className="absolute top-10 left-10 w-20 h-20 rounded-full border-2 border-blue-300/40"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                />

                {/* Professional illustration placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <motion.div
                      animate={{ y: [-10, 10, -10] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-40 h-40 mx-auto mb-4 rounded-full flex items-center justify-center"
                      style={{ background: 'linear-gradient(135deg, #1a6fe8, #60a5fa)' }}
                    >
                      <Users size={64} className="text-white" />
                    </motion.div>
                    <p className="text-blue-800 font-bold text-xl">Enterprise Excellence</p>
                    <p className="text-blue-600 text-sm mt-1">Next-Gen Learning Platform</p>
                  </div>
                </div>

                {/* Floating stat badges */}
                {floatingCards.map((card, i) => (
                  <motion.div
                    key={card.label}
                    className="absolute glass rounded-2xl px-4 py-3 shadow-lg"
                    style={{
                      top: `${20 + i * 30}%`,
                      right: i % 2 === 0 ? '5%' : 'auto',
                      left: i % 2 === 1 ? '5%' : 'auto',
                    }}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + i * 0.2 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ background: `${card.color}20` }}
                      >
                        <card.icon size={16} style={{ color: card.color }} />
                      </div>
                      <span className="text-sm font-bold text-gray-700">{card.label}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Floating orbit ring */}
            <motion.div
              className="absolute -top-8 -right-8 w-24 h-24 rounded-full border-4 border-dashed border-blue-300/60"
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute -bottom-6 -left-6 w-16 h-16 rounded-full"
              style={{ background: 'linear-gradient(135deg, #1a6fe8, #60a5fa)' }}
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360],
              }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
