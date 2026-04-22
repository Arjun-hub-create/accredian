'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  {
    number: 10000,
    suffix: '+',
    label: 'Professionals Trained For Exceptional Career Success',
    display: '10K+',
    color: '#1a6fe8',
  },
  {
    number: 200,
    suffix: '+',
    label: 'Sessions Delivered With Unmatched Learning Excellence',
    display: '200+',
    color: '#1a6fe8',
  },
  {
    number: 5000,
    suffix: '+',
    label: 'Active Learners Engaged In Dynamic Courses',
    display: '5K+',
    color: '#1a6fe8',
  },
];

function CounterNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  const display = target >= 1000 ? `${Math.floor(count / 1000)}K${suffix}` : `${count}${suffix}`;

  return <span ref={ref}>{display}</span>;
}

export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="stats" className="py-24 bg-white relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #1a6fe8, transparent)' }}
          animate={{ scale: [1, 1.3, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 20, repeat: Infinity }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-black mb-3">
            Our <span className="gradient-text">Track Record</span>
          </h2>
          <p className="text-gray-500 text-lg">
            The Numbers Behind <span className="text-blue-600 font-semibold">Our Success</span>
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting lines (desktop) */}
          <div className="hidden md:block absolute top-1/2 left-1/3 right-1/3 h-px bg-gradient-to-r from-blue-100 to-blue-200" />
          <div className="hidden md:block absolute top-1/2 left-2/3 right-0 h-px bg-gradient-to-r from-blue-200 to-blue-100" />

          {stats.map((stat, i) => (
            <motion.div
              key={stat.display}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{
                y: -8,
                boxShadow: '0 30px 60px rgba(26,111,232,0.15)',
              }}
              className="relative bg-white rounded-3xl p-8 shadow-md shadow-blue-50 border border-blue-50 text-center group cursor-default transition-all duration-300"
            >
              {/* Glow on hover */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                {/* Number bubble */}
                <motion.div
                  className="w-28 h-28 mx-auto mb-6 rounded-full flex items-center justify-center text-white font-black text-2xl"
                  style={{
                    background: 'linear-gradient(135deg, #dbeafe, #bfdbfe)',
                    color: '#1a6fe8',
                  }}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <CounterNumber target={stat.number} suffix={stat.suffix} />
                </motion.div>

                <p className="text-gray-600 font-medium text-sm leading-relaxed">{stat.label}</p>

                {/* Animated underline */}
                <motion.div
                  className="h-0.5 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full mt-4 mx-auto"
                  initial={{ width: 0 }}
                  animate={inView ? { width: '60%' } : {}}
                  transition={{ duration: 1, delay: i * 0.2 + 0.5 }}
                />
              </div>

              {/* Divider on desktop */}
              {i < stats.length - 1 && (
                <div className="hidden md:block absolute right-0 top-8 bottom-8 w-px bg-blue-100" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
