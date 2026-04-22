'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const clients = [
  { name: 'Reliance', color: '#1a1a2e', abbr: 'RIL' },
  { name: 'HCL', color: '#005baa', abbr: 'HCL' },
  { name: 'IBM', color: '#1f70c1', abbr: 'IBM' },
  { name: 'CRIF', color: '#ff6b00', abbr: 'CRIF' },
  { name: 'ADP', color: '#e00', abbr: 'ADP' },
  { name: 'Bayer', color: '#10a64a', abbr: 'BAYER' },
  { name: 'TCS', color: '#0052cc', abbr: 'TCS' },
  { name: 'Wipro', color: '#341f6d', abbr: 'WIPRO' },
  { name: 'Infosys', color: '#007cc3', abbr: 'INFY' },
  { name: 'Accenture', color: '#a100ff', abbr: 'ACN' },
];

// duplicate for infinite scroll
const allClients = [...clients, ...clients];

export default function ClientsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="clients" className="py-24 bg-gradient-to-b from-white to-blue-50/50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <h2 className="text-4xl lg:text-5xl font-black mb-3">
            Our Proven <span className="gradient-text">Partnerships</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Successful Collaborations With the{' '}
            <span className="text-blue-600 font-semibold">Industry&apos;s Best</span>
          </p>
        </motion.div>
      </div>

      {/* Marquee track 1 */}
      <div className="overflow-hidden mb-6 relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #f8faff, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #f8faff, transparent)' }} />
        <div className="marquee-track flex gap-6 w-max">
          {allClients.map((client, i) => (
            <motion.div
              key={`${client.name}-${i}`}
              whileHover={{ scale: 1.08, y: -4 }}
              className="flex-shrink-0 w-40 h-20 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-md hover:border-blue-100"
            >
              <div className="text-center">
                <div
                  className="text-lg font-black tracking-wider"
                  style={{ color: client.color }}
                >
                  {client.abbr}
                </div>
                <div className="text-xs text-gray-400 mt-0.5">{client.name}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Marquee track 2 (reverse) */}
      <div className="overflow-hidden relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #f8faff, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #f8faff, transparent)' }} />
        <div
          className="flex gap-6 w-max"
          style={{ animation: 'marquee 40s linear infinite reverse' }}
        >
          {[...allClients].reverse().map((client, i) => (
            <motion.div
              key={`rev-${client.name}-${i}`}
              whileHover={{ scale: 1.08, y: -4 }}
              className="flex-shrink-0 w-40 h-20 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-md hover:border-blue-100"
            >
              <div className="text-center">
                <div
                  className="text-lg font-black tracking-wider"
                  style={{ color: client.color }}
                >
                  {client.abbr}
                </div>
                <div className="text-xs text-gray-400 mt-0.5">{client.name}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
