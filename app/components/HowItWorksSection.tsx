'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Search, PhoneCall, BookOpen, Award, ArrowDown } from 'lucide-react';

const steps = [
  {
    step: '01',
    icon: Search,
    title: 'Identify Needs',
    desc: 'We assess your organization\'s skill gaps and learning objectives through a comprehensive audit.',
    color: '#1a6fe8',
  },
  {
    step: '02',
    icon: PhoneCall,
    title: 'Consult & Plan',
    desc: 'Our experts craft a tailored training roadmap aligned to your business goals and timeline.',
    color: '#8b5cf6',
  },
  {
    step: '03',
    icon: BookOpen,
    title: 'Learn & Apply',
    desc: 'Engage teams with live sessions, self-paced modules, and real-world projects for deep learning.',
    color: '#10b981',
  },
  {
    step: '04',
    icon: Award,
    title: 'Certify & Grow',
    desc: 'Professionals earn recognized credentials and your business sees measurable ROI.',
    color: '#f59e0b',
  },
];

export default function HowItWorksSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="how-it-works" className="py-24 bg-gradient-to-b from-white to-blue-50/40" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-black mb-3">
            How We <span className="gradient-text">Deliver Results</span> That Matter?
          </h2>
          <p className="text-gray-500 text-lg">
            A Structured Three-Step Approach to{' '}
            <span className="text-blue-600 font-semibold">Skill Development</span>
          </p>
        </motion.div>

        {/* Desktop: horizontal flow */}
        <div className="hidden lg:grid grid-cols-4 gap-6 relative">
          {/* Progress line */}
          <motion.div
            className="absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 via-green-200 to-yellow-200"
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
            style={{ transformOrigin: 'left' }}
          />

          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 + 0.3, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-col items-center text-center group"
            >
              {/* Icon circle */}
              <motion.div
                whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.3 }}
                className="relative w-14 h-14 rounded-full flex items-center justify-center mb-6 shadow-lg cursor-pointer z-10"
                style={{
                  background: `linear-gradient(135deg, ${step.color}, ${step.color}cc)`,
                  boxShadow: `0 8px 30px ${step.color}40`,
                }}
              >
                <step.icon size={24} className="text-white" />
                {/* Step label */}
                <div
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white text-xs font-black flex items-center justify-center shadow-sm"
                  style={{ color: step.color, border: `2px solid ${step.color}30` }}
                >
                  {i + 1}
                </div>
              </motion.div>

              {/* Card */}
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 transition-all duration-300 group-hover:shadow-lg group-hover:border-blue-100 w-full"
              >
                <span
                  className="text-3xl font-black opacity-10 block mb-2"
                  style={{ color: step.color }}
                >
                  {step.step}
                </span>
                <h3 className="font-bold text-gray-800 text-base mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Mobile: vertical */}
        <div className="lg:hidden flex flex-col gap-6 relative">
          <div className="absolute left-8 top-16 bottom-16 w-0.5 bg-gradient-to-b from-blue-200 to-yellow-200" />
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.15 }}
              className="flex gap-6 items-start pl-4"
            >
              <div
                className="relative w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg z-10"
                style={{ background: `linear-gradient(135deg, ${step.color}, ${step.color}cc)` }}
              >
                <step.icon size={20} className="text-white" />
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex-1">
                <p className="text-xs font-bold text-gray-300 mb-1">{step.step}</p>
                <h3 className="font-bold text-gray-800 mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
