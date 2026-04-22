'use client';
import { motion } from 'framer-motion';
import { Globe, ExternalLink, Share2, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';

const socialIcons = [Globe, Share2, ExternalLink];

const footerLinks = {
  Programs: ['Gen-AI Mastery', 'Leadership Elevation', 'Tech & Data Insights', 'Fintech Innovation', 'Operations Excellence'],
  Company: ['About Us', 'Our Team', 'Careers', 'Blog', 'Press'],
  Resources: ['Case Studies', 'Whitepapers', 'Webinars', 'Learning Hub', 'API Docs'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'],
};

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-gray-950 text-white pt-16 pb-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #1a6fe8, transparent)' }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top grid */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-8 pb-12 border-b border-gray-800">
          {/* Brand */}
          <div className="col-span-2">
            <div className="mb-4">
              <span className="text-2xl font-black text-blue-400">accredian</span>
              <p className="text-gray-500 text-xs mt-0.5 tracking-widest uppercase">credentials that matter</p>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Empowering enterprises with next-gen learning solutions. Cultivate high-performance teams through expert, industry-aligned training.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {socialIcons.map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:text-blue-400 hover:bg-gray-700 transition-all"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-bold text-white text-sm mb-4">{category}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-400 text-sm hover:text-blue-400 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact strip */}
        <div className="flex flex-wrap gap-6 py-8 border-b border-gray-800">
          {[
            { icon: Mail, label: 'enterprise@accredian.com' },
            { icon: Phone, label: '+91 98765 43210' },
            { icon: MapPin, label: 'Bengaluru, Karnataka, India' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2 text-gray-400 text-sm">
              <item.icon size={15} className="text-blue-400" />
              {item.label}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Accredian. All rights reserved.{' '}
            <span className="text-gray-600">Built with ❤️ for enterprise excellence.</span>
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/30"
          >
            <ArrowUp size={18} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
