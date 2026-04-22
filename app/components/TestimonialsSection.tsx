'use client';
import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'L&D Head, Reliance Industries',
    company: 'Reliance',
    text: 'Accredian transformed our learning culture. The tailored programs aligned perfectly with our strategic goals, and we saw measurable improvements in team performance within 3 months.',
    rating: 5,
    avatar: 'PS',
    color: '#1a6fe8',
  },
  {
    name: 'Rajesh Kumar',
    role: 'VP Engineering, HCL Technologies',
    company: 'HCL',
    text: 'The Gen-AI Mastery program upskilled our entire tech team in record time. The curriculum quality and expert mentors made all the difference.',
    rating: 5,
    avatar: 'RK',
    color: '#005baa',
  },
  {
    name: 'Aisha Patel',
    role: 'Chief People Officer, IBM India',
    company: 'IBM',
    text: "We've partnered with several L&D providers but none match Accredian's depth of expertise and flexibility. Our leadership team loves the Executive programs.",
    rating: 5,
    avatar: 'AP',
    color: '#1f70c1',
  },
  {
    name: 'Suresh Nair',
    role: 'HR Director, ADP India',
    company: 'ADP',
    text: 'The ROI has been exceptional. Our employees are more engaged, productive, and the retention rate improved by 40% post-training with Accredian.',
    rating: 5,
    avatar: 'SN',
    color: '#cc0000',
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-black mb-3">
            What <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-gray-500 text-lg">Real Results from Real Enterprises</p>
        </motion.div>

        {/* Main testimonial */}
        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-8 lg:p-12 relative overflow-hidden"
            >
              {/* Quote icon */}
              <Quote
                size={64}
                className="absolute top-6 right-8 text-blue-100 opacity-60"
                strokeWidth={1}
              />

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <Star key={i} size={20} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              <p className="text-gray-700 text-lg lg:text-xl leading-relaxed mb-8 relative z-10 italic">
                &ldquo;{testimonials[current].text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                  style={{ background: `linear-gradient(135deg, ${testimonials[current].color}, ${testimonials[current].color}aa)` }}
                >
                  {testimonials[current].avatar}
                </div>
                <div>
                  <p className="font-bold text-gray-800">{testimonials[current].name}</p>
                  <p className="text-gray-500 text-sm">{testimonials[current].role}</p>
                </div>
                <div className="ml-auto">
                  <span className="text-xs font-semibold px-3 py-1.5 bg-white rounded-full text-blue-600 shadow-sm border border-blue-100">
                    {testimonials[current].company}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border-2 border-blue-200 flex items-center justify-center text-blue-600 hover:bg-blue-50 transition-all hover:border-blue-400"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`transition-all duration-300 rounded-full ${
                    i === current ? 'w-8 h-3 bg-blue-600' : 'w-3 h-3 bg-blue-200 hover:bg-blue-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full border-2 border-blue-200 flex items-center justify-center text-blue-600 hover:bg-blue-50 transition-all hover:border-blue-400"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Mini testimonial cards */}
        <div className="hidden lg:grid grid-cols-4 gap-4 mt-12">
          {testimonials.map((t, i) => (
            <motion.button
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 + 0.5 }}
              onClick={() => setCurrent(i)}
              className={`text-left p-4 rounded-2xl border-2 transition-all duration-300 ${
                i === current
                  ? 'border-blue-400 bg-blue-50 shadow-md'
                  : 'border-gray-100 bg-white hover:border-blue-200'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}aa)` }}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-700 text-xs">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.company}</p>
                </div>
              </div>
              <p className="text-gray-500 text-xs line-clamp-2 leading-relaxed">{t.text}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
