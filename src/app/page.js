import React from 'react';
import Link from 'next/link';
import { TrendingUp, Building2, Code, CheckCircle, ShieldCheck, Layers, BarChart3, ChevronRight } from 'lucide-react';

export default function Home() {
  const colors = {
    primaryBlue: "#2563EB",
    accentGreen: "#16A34A",
    darkGrey: "#1F2937",
    lightGrey: "#F3F4F6",
  };

  return (
    <div>
      
      {/* Hero Section */}
      <section id="home" className="py-20 lg:py-32" style={{ backgroundColor: colors.lightGrey }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900">
                Integrated Excellence in{" "}
                <span style={{ color: colors.primaryBlue }}>Software</span>,{" "}
                <span style={{ color: colors.accentGreen }}>Finance</span> &{" "}
                <span className="text-gray-700">Construction</span>.
              </h1>
              <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                From digital infrastructure to physical foundations, Graphyte provides expert consultancy and contracting services to build your business from the ground up.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link href="#services">
                  <button className="px-8 py-3 rounded-md text-white font-semibold shadow-lg transition transform hover:-translate-y-1 flex items-center justify-center gap-2" style={{ backgroundColor: colors.primaryBlue }}>
                    Our Services <ChevronRight className="w-4 h-4" />
                  </button>
                </Link>
              </div>
            </div>
            
            {/* Abstract Graphic */}
            <div className="relative hidden lg:block h-96">
               <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72">
                  <div className="bg-white p-6 rounded-xl shadow-2xl border-t-4" style={{ borderColor: colors.accentGreen }}>
                      <div className="flex items-center gap-3 mb-4">
                          <div className="p-2 bg-blue-50 rounded-lg">
                              <TrendingUp className="w-6 h-6" style={{ color: colors.accentGreen }} />
                          </div>
                          <h3 className="font-bold text-gray-800">Growth Analytics</h3>
                      </div>
                      <div className="h-24 w-full bg-gradient-to-r from-blue-50 to-green-50 rounded flex items-end justify-around p-2">
                          <div className="w-4 bg-blue-200 h-8 rounded"></div>
                          <div className="w-4 bg-blue-300 h-12 rounded"></div>
                          <div className="w-4 bg-green-400 h-16 rounded"></div>
                          <div className="w-4 bg-green-500 h-20 rounded"></div>
                      </div>
                  </div>
                  <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-xl shadow-lg z-10 border-l-4" style={{ borderColor: colors.primaryBlue }}>
                      <Code className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="absolute -top-4 -left-4 bg-white p-4 rounded-xl shadow-lg z-10 border-b-4 border-gray-400">
                      <Building2 className="w-8 h-8 text-gray-600" />
                  </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-base font-semibold tracking-wide uppercase" style={{ color: colors.accentGreen }}>Corporate Profile</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              About Graphyte Consulting
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Graphyte is a multi-disciplinary firm duly registered with the Ministry of Corporate Affairs (MCA). We operate at the intersection of technology, finance, and infrastructure.
              </p>
              <div className="space-y-4">
                <p className="text-gray-700"><strong>Company Name:</strong> Graphyte Consulting Private Limited</p>
                <p className="text-gray-700"><strong>Status:</strong> <span className="text-green-600 font-semibold">Active</span></p>
              </div>
            </div>

            {/* MCA Data Card */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 shadow-sm">
              <h3 className="text-xl font-bold text-gray-800 border-b pb-4 mb-6 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" style={{ color: colors.primaryBlue }} />
                Official Registration Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">CIN</p>
                  <p className="font-mono text-sm font-semibold text-gray-900">U74140TG2021PTC152294</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Registration Date</p>
                  <p className="text-sm font-semibold text-gray-900">15th June 2021</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">ROC Office</p>
                  <p className="text-sm font-semibold text-gray-900">ROC - Hyderabad</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20" style={{ backgroundColor: colors.lightGrey }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-base font-semibold tracking-wide uppercase" style={{ color: colors.primaryBlue }}>Our Expertise</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">Core Service Pillars</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition duration-300 overflow-hidden group">
              <div className="p-8">
                <div className="inline-flex p-3 rounded-lg mb-4 bg-blue-50">
                  <Code className="w-8 h-8" style={{ color: colors.primaryBlue }} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Software & IT</h3>
                <p className="text-gray-600 mb-6">Scalable digital strategies and software development.</p>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 mt-0.5" style={{ color: colors.primaryBlue }} />Enterprise Software</li>
                  <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 mt-0.5" style={{ color: colors.primaryBlue }} />IT Consultancy</li>
                  <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 mt-0.5" style={{ color: colors.primaryBlue }} />System Maintenance</li>
                </ul>
              </div>
              <div className="h-1 w-full" style={{ backgroundColor: colors.primaryBlue }}></div>
            </div>

            {/* Service 2 */}
            <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition duration-300 overflow-hidden group">
              <div className="p-8">
                <div className="inline-flex p-3 rounded-lg mb-4 bg-green-50">
                  <TrendingUp className="w-8 h-8" style={{ color: colors.accentGreen }} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Financial Advisory</h3>
                <p className="text-gray-600 mb-6">Expert navigation through complex fiscal landscapes.</p>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 mt-0.5" style={{ color: colors.accentGreen }} />Financial Planning</li>
                  <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 mt-0.5" style={{ color: colors.accentGreen }} />Risk Management</li>
                  <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 mt-0.5" style={{ color: colors.accentGreen }} />Compliance Support</li>
                </ul>
              </div>
              <div className="h-1 w-full" style={{ backgroundColor: colors.accentGreen }}></div>
            </div>

            {/* Service 3 */}
            <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition duration-300 overflow-hidden group">
              <div className="p-8">
                <div className="inline-flex p-3 rounded-lg mb-4 bg-gray-100">
                  <Building2 className="w-8 h-8 text-gray-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Construction</h3>
                <p className="text-gray-600 mb-6">Professional contracting and engineering oversight.</p>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 mt-0.5 text-gray-600" />Civil Contracting</li>
                  <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 mt-0.5 text-gray-600" />Project Management</li>
                  <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 mt-0.5 text-gray-600" />Infrastructure Design</li>
                </ul>
              </div>
              <div className="h-1 w-full bg-gray-600"></div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Why Us Section */}
      <section className="py-20 text-white" style={{ backgroundColor: colors.darkGrey }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold mb-12">Why Partner With Graphyte?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6">
              <Layers className="w-12 h-12 mx-auto mb-4" style={{ color: colors.primaryBlue }} />
              <h3 className="text-xl font-bold mb-2">Multi-Disciplinary Edge</h3>
              <p className="text-gray-400">One-stop shop for technology, capital, and infrastructure.</p>
            </div>
            <div className="p-6">
              <ShieldCheck className="w-12 h-12 mx-auto mb-4" style={{ color: colors.accentGreen }} />
              <h3 className="text-xl font-bold mb-2">Statutory Transparency</h3>
              <p className="text-gray-400">Full compliance with MCA and ROC regulations.</p>
            </div>
            <div className="p-6">
              <BarChart3 className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <h3 className="text-xl font-bold mb-2">Adaptive Expertise</h3>
              <p className="text-gray-400">Specialized knowledge across three distinct sectors.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}