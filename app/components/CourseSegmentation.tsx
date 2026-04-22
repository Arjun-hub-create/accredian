'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const segments = [
  {
    title: 'Program Specific',
    desc: 'Certificate, Executive, Post Graduate Certificate',
    gradient: 'from-blue-400 to-indigo-500',
    emoji: '🎓',
    tags: ['Certificate', 'Executive', 'PG'],
  },
  {
    title: 'Industry Specific',
    desc: 'IT, Healthcare, Retail, Finance, Education, Manufacturing',
    gradient: 'from-purple-400 to-pink-500',
    emoji: '🏭',
    tags: ['IT', 'Healthcare', 'Finance'],
  },
  {
    title: 'Topic Specific',
    desc: 'Machine Learning, Design, Analytics, Cybersecurity, Cloud',
    gradient: 'from-cyan-400 to-blue-500',
    emoji: '🔬',
    tags: ['ML', 'Cloud', 'Analytics'],
  },
  {
    title: 'Level Specific',
    desc: 'Senior Leadership, Mid-Career Professionals, Freshers',
    gradient: 'from-orange-400 to-rose-500',
    emoji: '📊',
    tags: ['Senior', 'Mid-Career', 'Freshers'],
  },
];

export default function CourseSegmentation() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-black mb-3">
            Tailored <span className="gradient-text">Course Segmentation</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Explore <span className="text-blue-600 font-semibold">Custom-fit Courses</span> Designed to Address Every Professional Focus
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {segments.map((seg, i) => (
            <motion.div
              key={seg.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-400 cursor-pointer border border-gray-100"
            >
              {/* Image area */}
              <div className={`relative h-48 bg-gradient-to-br ${seg.gradient} flex items-center justify-center overflow-hidden`}>
                <motion.div
                  className="text-7xl"
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut' }}
                >
                  {seg.emoji}
                </motion.div>
                {/* Floating circles decoration */}
                <motion.div
                  className="absolute top-4 right-4 w-16 h-16 rounded-full bg-white/10"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                />
                <motion.div
                  className="absolute bottom-4 left-4 w-10 h-10 rounded-full bg-white/15"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 4, repeat: Infinity, delay: i * 0.3 }}
                />
              </div>

              {/* Content */}
              <div className="p-5 bg-white">
                <h3 className="text-blue-600 font-bold text-lg mb-2">{seg.title}</h3>
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">{seg.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {seg.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
