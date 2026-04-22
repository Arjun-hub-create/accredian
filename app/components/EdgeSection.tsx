'use client';
import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Lightbulb, MessageSquare, Settings, Globe, TrendingUp, Target, Package, ChevronRight } from 'lucide-react';

const edgeItems = [
  {
    icon: Lightbulb,
    title: 'Tailored Solutions',
    desc: 'Programs customized to your organization\'s goals and challenges.',
    position: 'top',
  },
  {
    icon: MessageSquare,
    title: 'Expert Guidance',
    desc: 'Learn from industry leaders with real-world success.',
    position: 'bottom',
  },
  {
    icon: Settings,
    title: 'Innovative Framework',
    desc: 'Proprietary methods for impactful, application-driven results.',
    position: 'top',
  },
  {
    icon: Globe,
    title: 'Advanced Technology',
    desc: 'State-of-the-art LMS for seamless learning experiences.',
    position: 'bottom',
  },
  {
    icon: TrendingUp,
    title: 'Diverse Offerings',
    desc: 'Courses across industries, skill levels, and emerging fields.',
    position: 'top',
  },
  {
    icon: Target,
    title: 'Proven Impact',
    desc: 'Trusted by leading organizations for measurable ROI.',
    position: 'bottom',
  },
  {
    icon: Package,
    title: 'Flexible Delivery',
    desc: 'Online and offline options tailored to your needs.',
    position: 'top',
  },
];

export default function EdgeSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="edge" className="py-24 bg-white overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-black mb-3">
            The <span className="gradient-text">Accredian Edge</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Key Aspects of <span className="text-blue-600 font-semibold">Our Strategic Training</span>
          </p>
        </motion.div>

        {/* Desktop timeline */}
        <div className="hidden lg:block">
          {/* Top row labels */}
          <div className="grid grid-cols-7 gap-2 mb-4">
            {edgeItems.map((item, i) => (
              <div key={i} className={`${item.position === 'top' ? 'block' : 'invisible'}`}>
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  className="text-center"
                >
                  <p className="font-bold text-gray-800 text-sm mb-1">{item.title}</p>
                  <p className="text-gray-500 text-xs leading-snug">{item.desc}</p>
                </motion.div>
              </div>
            ))}
          </div>

          {/* Timeline row with circles */}
          <div className="relative flex items-center justify-between mb-4">
            {/* Connecting line */}
            <motion.div
              className="absolute top-1/2 left-8 right-8 h-0.5 bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200 -translate-y-1/2"
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.5, delay: 0.3 }}
              style={{ transformOrigin: 'left' }}
            />
            {edgeItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : {}}
                transition={{ delay: i * 0.1 + 0.5, type: 'spring', stiffness: 200 }}
                whileHover={{ scale: 1.1 }}
                onClick={() => setActiveIndex(i)}
                className={`relative z-10 w-16 h-16 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 border-4 ${
                  activeIndex === i
                    ? 'border-blue-600 shadow-lg shadow-blue-200'
                    : 'border-blue-200'
                }`}
                style={{
                  background: activeIndex === i
                    ? 'linear-gradient(135deg, #1a6fe8, #2979ff)'
                    : 'linear-gradient(135deg, #dbeafe, #bfdbfe)',
                }}
              >
                <item.icon
                  size={24}
                  className={activeIndex === i ? 'text-white' : 'text-blue-600'}
                />
                {/* Arrow between circles */}
                {i < edgeItems.length - 1 && (
                  <ChevronRight
                    size={16}
                    className="absolute -right-6 top-1/2 -translate-y-1/2 text-blue-300"
                  />
                )}
              </motion.div>
            ))}
          </div>

          {/* Bottom row labels */}
          <div className="grid grid-cols-7 gap-2 mt-4">
            {edgeItems.map((item, i) => (
              <div key={i} className={`${item.position === 'bottom' ? 'block' : 'invisible'}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  className="text-center"
                >
                  <p className="font-bold text-gray-800 text-sm mb-1">{item.title}</p>
                  <p className="text-gray-500 text-xs leading-snug">{item.desc}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile grid */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
          {edgeItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 p-4 bg-blue-50 rounded-2xl"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0">
                <item.icon size={20} className="text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-800 text-sm mb-1">{item.title}</p>
                <p className="text-gray-500 text-xs">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
