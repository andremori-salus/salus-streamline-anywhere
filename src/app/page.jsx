"use client";

import { useState } from "react";
import {
  Sparkles,
  Zap,
  Shield,
  BarChart3,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                SALUS
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a
                href="#product"
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                Product
              </a>
              <a
                href="#enterprise"
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                Enterprise
              </a>
              <a
                href="#pricing"
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                Pricing
              </a>
              <div className="relative">
                <button
                  onClick={() => setResourcesOpen(!resourcesOpen)}
                  className="text-gray-700 hover:text-blue-600 font-medium transition flex items-center space-x-1"
                >
                  <span>Resources</span>
                  <ChevronDown size={16} />
                </button>
              </div>
            </nav>

            {/* Desktop Login Button */}
            <button className="hidden md:block px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-medium hover:shadow-lg transition">
              Login
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pt-4 pb-4 space-y-4">
              <a
                href="#product"
                className="block text-gray-700 hover:text-blue-600 font-medium"
              >
                Product
              </a>
              <a
                href="#enterprise"
                className="block text-gray-700 hover:text-blue-600 font-medium"
              >
                Enterprise
              </a>
              <a
                href="#pricing"
                className="block text-gray-700 hover:text-blue-600 font-medium"
              >
                Pricing
              </a>
              <a
                href="#resources"
                className="block text-gray-700 hover:text-blue-600 font-medium"
              >
                Resources
              </a>
              <button className="w-full px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-medium">
                Login
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full mb-8">
            <Sparkles size={16} className="text-blue-600" />
            <span className="text-sm font-medium text-gray-700">
              Smart, secure, scalable
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            AI-Native DevSecOps
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              platform for accelerated
            </span>
            <br />
            growth
          </h1>

          {/* Subheading */}
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
            Secure, scalable software without the headache - Salus lets you
            focus on growth, while the platform handles the rest.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold text-lg hover:shadow-xl transition transform hover:-translate-y-1">
              Sign up
            </button>
            <button className="px-8 py-4 bg-white text-gray-700 rounded-full font-semibold text-lg border-2 border-gray-200 hover:border-blue-600 hover:text-blue-600 transition">
              Request demo
            </button>
          </div>

          {/* Social Proof */}
          <div className="flex items-center justify-center space-x-3 text-gray-600">
            <div className="flex -space-x-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white"></div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-white"></div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 border-2 border-white"></div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 border-2 border-white"></div>
            </div>
            <p className="text-sm">
              Trusted by professional developers globally. Deploy in minutes.
            </p>
          </div>
        </div>
      </section>

      {/* Product Screenshot Section */}
      <section className="pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
            {/* Mock Dashboard */}
            <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-8">
              <div className="bg-white rounded-xl shadow-lg p-6">
                {/* Dashboard Header */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
                  <div className="flex items-center space-x-4">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    <span className="ml-4 text-sm font-semibold text-gray-700">
                      Team workspace / Weather API
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                      Production
                    </span>
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="col-span-1 space-y-4">
                    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4">
                      <h3 className="text-sm font-semibold text-gray-700 mb-3">
                        Environments
                      </h3>
                      <div className="bg-white rounded-lg p-3 border-2 border-blue-600">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold text-gray-900">
                            Production
                          </span>
                          <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs">
                            Active
                          </span>
                        </div>
                        <div className="text-xs text-gray-500 space-y-1">
                          <div>Domain: Salus</div>
                          <div>Custom</div>
                        </div>
                      </div>
                      <div className="mt-3 bg-white rounded-lg p-3">
                        <span className="text-sm text-gray-600">
                          Recent deployment
                        </span>
                        <div className="text-xs text-gray-500 mt-1">
                          In progress • 2 min ago
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-span-2 space-y-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h3 className="text-sm font-semibold text-gray-700 mb-3">
                        Current release details
                      </h3>
                      <div className="bg-white rounded-lg p-4 space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="text-sm text-gray-900 mb-2">
                              Merge pull request #95 from
                              salus-inc-templates/update-readme
                            </p>
                            <div className="flex items-center space-x-4 text-xs text-gray-500">
                              <span>🔀 main</span>
                              <span>✅ passed</span>
                              <span>🕐 3.4s</span>
                              <span>👤 Dave Smith</span>
                              <span>📅 Deployed 5 days ago</span>
                            </div>
                          </div>
                          <button className="text-xs text-blue-600 font-medium">
                            Pipeline details
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-3 border-t border-gray-100">
                          <div>
                            <div className="text-xs text-gray-500 mb-1">
                              Networking
                            </div>
                            <div className="text-sm text-gray-900">Public</div>
                          </div>
                          <div>
                            <div className="text-xs text-gray-500 mb-1">
                              Deployment
                            </div>
                            <div className="text-sm text-gray-900">
                              Auto deployment
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition border border-gray-100">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center mb-6">
                <Sparkles size={28} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                AI-powered
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Our AI-driven platform empowers your engineers to concentrate on
                building innovative software solutions. It handles the
                complexities of production-grade operations, ensuring your
                software runs seamlessly and efficiently.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition border border-gray-100">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center mb-6">
                <Zap size={28} className="text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Zero-touch deployments
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Effortlessly launch new projects, features, and fixes – no
                complicated setup needed. Salus intelligently configures your
                pipelines, metrics, logging, and more.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition border border-gray-100">
              <div className="w-14 h-14 bg-gradient-to-br from-pink-100 to-pink-200 rounded-xl flex items-center justify-center mb-6">
                <Shield size={28} className="text-pink-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Proactive built-in security
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Our vulnerability scanning identifies security threats early,
                allowing you to address them and prevent potential problems
                proactively.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition border border-gray-100">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl flex items-center justify-center mb-6">
                <BarChart3 size={28} className="text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Centralized insights & real-time monitoring
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Get live performance and operational analytics, helping you
                quickly identify and resolve issues that affect your code.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full mb-8">
            <span className="text-sm font-medium text-gray-700">
              Your Developer Platform
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Unlock operational excellence,
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              with confidence
            </span>
          </h2>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12 px-6">
        <div className="max-w-7xl mx-auto text-center text-gray-600">
          <p className="text-sm">© 2024 Salus. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
