'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Monitor, MonitorX, GraduationCap, Briefcase } from 'lucide-react';

const audiences = [
  {
    icon: Monitor,
    title: 'Tech Professionals',
    desc: 'Enhance expertise, embrace tech, drive innovation.',
    color: '#1a6fe8',
  },
  {
    icon: MonitorX,
    title: 'Non-Tech Professionals',
    desc: 'Adapt digitally, collaborate in tech environments.',
    color: '#10b981',
  },
  {
    icon: GraduationCap,
    title: 'Emerging Professionals',
    desc: 'Develop powerful skills for rapid career growth.',
    color: '#f59e0b',
  },
  {
    icon: Briefcase,
    title: 'Senior Professionals',
    desc: 'Strengthen leadership, enhance strategic decisions.',
    color: '#8b5cf6',
  },
];

export default function CATSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="cat" className="py-24 overflow-hidden" ref={ref}>
      {/* Blue banner card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #1a6fe8 0%, #1565c0 100%)' }}
        >
          {/* Decorative bg elements */}
          <motion.div
            className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10"
            style={{ background: 'white', filter: 'blur(60px)' }}
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute -bottom-10 left-40 w-64 h-64 rounded-full opacity-10"
            style={{ background: 'white', filter: 'blur(40px)' }}
            animate={{ scale: [1.2, 1, 1.2] }}
            transition={{ duration: 6, repeat: Infinity, delay: 2 }}
          />

          <div className="relative z-10 grid lg:grid-cols-2 gap-8 p-8 lg:p-12">
            {/* Left */}
            <div className="flex flex-col justify-center">
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 }}
                className="text-blue-200 text-sm font-semibold uppercase tracking-widest mb-3"
              >
                Who Should Join?
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 }}
                className="text-white font-black text-3xl lg:text-4xl mb-6 leading-tight"
              >
                Strategic Skill Enhancement
              </motion.h2>

              {/* Illustration */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5, type: 'spring' }}
                className="flex gap-4 items-end"
              >
                <div className="flex gap-3 items-center">
                  {[40, 56, 48, 64, 52].map((h, i) => (
                    <motion.div
                      key={i}
                      className="w-8 rounded-t-lg bg-white/30"
                      style={{ height: h }}
                      initial={{ scaleY: 0 }}
                      animate={inView ? { scaleY: 1 } : {}}
                      transition={{ delay: 0.6 + i * 0.1 }}
                    />
                  ))}
                </div>
                <div className="ml-4">
                  <p className="text-white/70 text-sm">Career Growth</p>
                  <p className="text-white font-bold text-2xl">↑ 85%</p>
                </div>
              </motion.div>
            </div>

            {/* Right - Grid of audience types */}
            <div className="grid grid-cols-2 gap-4">
              {audiences.map((aud, i) => (
                <motion.div
                  key={aud.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.2)' }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 cursor-pointer transition-all duration-300 border border-white/10"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mb-3">
                    <aud.icon size={20} className="text-white" />
                  </div>
                  <h3 className="text-white font-bold text-sm mb-1">{aud.title}</h3>
                  <p className="text-blue-100 text-xs leading-snug">{aud.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* CAT Framework */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-black mb-3">
            The <span className="gradient-text">CAT Framework</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Our Proven Approach to <span className="text-blue-600 font-semibold">Learning Excellence</span>
          </p>
        </motion.div>

        {/* 3 circles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting arcs - desktop only */}
          <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 -translate-y-1/2 pointer-events-none">
            <svg viewBox="0 0 400 60" className="w-full h-16 opacity-30">
              <path d="M0,30 Q100,0 200,30 Q300,60 400,30" fill="none" stroke="#1a6fe8" strokeWidth="2" strokeDasharray="6,4" />
            </svg>
          </div>

          {[
            {
              letter: 'C',
              title: 'Concept',
              desc: 'Foundational knowledge for deep subject understanding.',
              icon: '💡',
            },
            {
              letter: 'A',
              title: 'Application',
              desc: 'Practical implementation through real-world scenarios.',
              icon: '⚙️',
            },
            {
              letter: 'T',
              title: 'Tools',
              desc: 'Resources and techniques for effective skill mastery.',
              icon: '🛠️',
            },
          ].map((item, i) => (
            <motion.div
              key={item.letter}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.5 + i * 0.2, type: 'spring', stiffness: 100 }}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center"
            >
              <div
                className="relative w-48 h-48 rounded-full border-4 border-blue-200 flex flex-col items-center justify-center text-center p-6 cursor-pointer group transition-all duration-300 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-100"
                style={{ background: 'linear-gradient(135deg, #f0f7ff, #e8f0fe)' }}
              >
                {/* Spinning ring */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-dashed border-blue-200 group-hover:border-blue-400"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                />

                {/* Dot on ring */}
                <motion.div
                  className="absolute w-3 h-3 bg-blue-500 rounded-full"
                  style={{ top: '-6px', left: '50%', x: '-50%' }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                />

                <div className="text-3xl mb-2">{item.icon}</div>
                <h3 className="font-black text-gray-800 text-xl mb-1">{item.title}</h3>
                <p className="text-gray-500 text-xs leading-snug">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
