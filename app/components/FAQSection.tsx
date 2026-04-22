'use client';
import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'What types of enterprise training programs does Accredian offer?',
    a: 'Accredian offers a comprehensive suite of training programs including Gen-AI Mastery, Leadership Elevation, Tech & Data Insights, Product & Innovation, Operations Excellence, Digital Enterprise, and Fintech Innovation — all customizable for your organization.',
  },
  {
    q: 'How does Accredian customize training for our organization?',
    a: "We begin with a detailed needs assessment to understand your team's skill gaps, business objectives, and learning preferences. Our curriculum specialists then design bespoke learning paths, choose delivery formats, and integrate your industry context.",
  },
  {
    q: 'What delivery formats are available?',
    a: 'We support fully online (self-paced and live virtual), fully offline (on-site workshops), and hybrid models. Our advanced LMS enables seamless blended learning with progress tracking, assessments, and certifications.',
  },
  {
    q: 'How long do enterprise programs typically run?',
    a: 'Program duration varies based on scope — from intensive 2-day workshops to comprehensive 6-month learning journeys. Most enterprise partnerships span 3–12 months to ensure meaningful skill transformation.',
  },
  {
    q: 'What credentials do learners receive?',
    a: 'Learners receive Accredian-certified credentials upon successful completion. These are industry-recognized certificates that carry value in the job market and within organizations as proof of verified upskilling.',
  },
  {
    q: 'How do you measure the ROI of training programs?',
    a: 'We use pre/post assessments, manager evaluations, productivity metrics, and retention data to demonstrate measurable impact. Our enterprise dashboard gives L&D leaders real-time visibility into learning outcomes and business impact.',
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="faqs" className="py-24 bg-gradient-to-b from-blue-50/30 to-white" ref={ref}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-black mb-3">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-gray-500 text-lg">Everything you need to know about Accredian Enterprise</p>
        </motion.div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className={`bg-white rounded-2xl border-2 overflow-hidden transition-all duration-300 ${
                open === i ? 'border-blue-200 shadow-lg shadow-blue-50' : 'border-gray-100 hover:border-blue-100'
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-semibold text-gray-800 pr-4 text-sm lg:text-base">{faq.q}</span>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                    open === i ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600'
                  }`}
                >
                  {open === i ? <Minus size={16} /> : <Plus size={16} />}
                </div>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <div className="px-6 pb-6 text-gray-600 text-sm lg:text-base leading-relaxed border-t border-blue-50 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
