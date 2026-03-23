import React from 'react';
import Link from 'next/link';
import { MapPin, Mail, Phone } from 'lucide-react';

const primaryBlue = '#2563EB';
const accentGreen = '#16A34A';

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Left Column: Contact Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Get in Touch</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-gray-800 rounded-lg">
                  <MapPin className="w-5 h-5" style={{ color: primaryBlue }} />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Registered Office</h4>
                  <p className="text-sm mt-1">C 702, C Block, My Space 1,<br />Bachupally, Hyderabad 500090</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2 bg-gray-800 rounded-lg">
                  <Mail className="w-5 h-5" style={{ color: accentGreen }} />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Email</h4>
                  <a href="mailto:info@graphyteconsulting.com" className="text-sm mt-1 hover:text-blue-400 transition">
                    info@graphyteconsulting.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2 bg-gray-800 rounded-lg">
                  <Phone className="w-5 h-5 text-gray-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Phone</h4>
                  <a href="tel:9700864482" className="text-sm mt-1 hover:text-blue-400 transition">
                    +91 9700864482
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: CTA */}
          <div className="bg-gray-800 rounded-xl p-8 flex flex-col justify-center">
            <h3 className="text-xl font-bold text-white mb-4">Ready to start your project?</h3>
            <p className="text-gray-400 mb-6">
              Whether its software development, financial planning, or construction management, our team is ready to assist.
            </p>
            <a href="mailto:info@graphyteconsulting.com">
              <button className="w-full px-6 py-3 rounded-md text-white font-semibold shadow-md transition hover:opacity-90" style={{ backgroundColor: primaryBlue }}>
                Send an Inquiry
              </button>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <span className="font-extrabold text-white tracking-tight">GRAPHYTE</span>
          </div>
          <p>© {new Date().getFullYear()} Graphyte Consulting Private Limited. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}