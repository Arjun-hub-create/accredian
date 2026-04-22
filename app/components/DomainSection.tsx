'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Lightbulb, Brain, Users, BarChart2, Settings, Globe, CreditCard } from 'lucide-react';

const domains = [
  { icon: Lightbulb, label: 'Product & Innovation Hub', color: '#3b82f6' },
  { icon: Brain, label: 'Gen-AI Mastery', color: '#8b5cf6' },
  { icon: Users, label: 'Leadership Elevation', color: '#10b981' },
  { icon: BarChart2, label: 'Tech & Data Insights', color: '#f59e0b' },
  { icon: Settings, label: 'Operations Excellence', color: '#ef4444' },
  { icon: Globe, label: 'Digital Enterprise', color: '#06b6d4' },
  { icon: CreditCard, label: 'Fintech Innovation Lab', color: '#ec4899' },
];

export default function DomainSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-24 bg-gradient-to-b from-blue-50/30 to-white overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-black mb-3">
            Our <span className="gradient-text">Domain Expertise</span>
          </h2>
          <p className="text-gray-500 text-lg">
            <span className="text-blue-600 font-semibold">Specialized Programs</span> Designed to Fuel Innovation
          </p>
        </motion.div>

        {/* 3-column grid with center item */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {domains.slice(0, 6).map((domain, i) => (
            <motion.div
              key={domain.label}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{
                y: -8,
                boxShadow: `0 20px 50px ${domain.color}25`,
                borderColor: domain.color,
              }}
              className="bg-white rounded-3xl p-8 border-2 border-gray-100 flex flex-col items-center gap-4 text-center cursor-pointer group transition-all duration-300"
            >
              <motion.div
                className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{ background: `${domain.color}15` }}
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.4 }}
              >
                <domain.icon size={28} style={{ color: domain.color }} />
              </motion.div>
              <p className="font-bold text-gray-800 text-base">{domain.label}</p>
              <motion.div
                className="h-0.5 rounded-full transition-all duration-300"
                style={{ background: domain.color }}
                initial={{ width: 0 }}
                whileHover={{ width: '60%' }}
              />
            </motion.div>
          ))}
        </div>

        {/* Center 7th item */}
        <div className="flex justify-center mt-5">
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ delay: 0.6, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            whileHover={{
              y: -8,
              boxShadow: `0 20px 50px ${domains[6].color}25`,
              borderColor: domains[6].color,
            }}
            className="w-full sm:w-[calc(33.333%-10px)] bg-white rounded-3xl p-8 border-2 border-gray-100 flex flex-col items-center gap-4 text-center cursor-pointer group transition-all duration-300"
          >
            <motion.div
              className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{ background: `${domains[6].color}15` }}
              whileHover={{ rotate: [0, -10, 10, 0] }}
            >
              {(() => { const Icon = domains[6].icon; return <Icon size={28} style={{ color: domains[6].color }} />; })()}
            </motion.div>
            <p className="font-bold text-gray-800 text-base">{domains[6].label}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
