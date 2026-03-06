import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu, X, ChevronDown, Phone, Mail, MapPin,
  Ear, Stethoscope, TestTubes, Users, Heart,
  Home, BookOpen, MessageSquare, ArrowRight,
  Activity, Baby, Truck, Star, BarChart3, Clock
} from 'lucide-react'

const navItems = [
  {
    label: 'About Us',
    path: '/about',
    children: [
      { label: 'About Us', path: '/about', icon: Heart, desc: 'Our mission & values' },
      { label: 'Our Expert Team', path: '/team', icon: Users, desc: 'Meet our audiologists' },
      { label: 'Success Stories', path: '/success-stories', icon: Star, desc: 'Patient testimonials' },
    ]
  },
  {
    label: 'Services',
    path: '/diagnostic-lab',
    children: [
      { label: 'Advanced Diagnostic Lab', path: '/diagnostic-lab', icon: TestTubes, desc: 'State-of-the-art testing' },
      { label: 'Hearing Tests', path: '/hearing-tests', icon: Activity, desc: 'Comprehensive evaluations' },
      { label: 'Online Hearing Test', path: '/online-hearing-test', icon: Ear, desc: 'Free screening from home' },
      { label: 'Pediatric Hearing Care', path: '/pediatric-hearing-care', icon: Baby, desc: 'Children specialist care' },
      { label: 'Home Visit Services', path: '/home-visit-services', icon: Truck, desc: 'Care at your doorstep' },
    ]
  },
  {
    label: 'Hearing Aids',
    path: '/hearing-aid-brands',
    children: [
      { label: 'All Brands', path: '/hearing-aid-brands', icon: Ear, desc: '10+ international brands' },
      { label: 'Compare Hearing Aids', path: '/hearing-aid-comparison', icon: BarChart3, desc: 'Find your perfect match' },
    ]
  },
  { label: 'Blog', path: '/blog' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setActiveDropdown(null)
  }, [location])

  return (
    <>
      {/* Main Header - Pill Style */}
      <header className="fixed top-0 left-0 right-0 z-50 py-4 px-4 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Full Pill Container */}
          <div className={`flex items-center justify-between px-6 md:px-8 py-3 md:py-4 rounded-full transition-all duration-300 ${
            scrolled
              ? 'bg-white/95 backdrop-blur-xl shadow-xl shadow-black/[0.08] border border-gray-200/80'
              : 'bg-white shadow-lg shadow-black/[0.05] border border-gray-200'
          }`}>
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group shrink-0">
              <div className="w-11 h-11 rounded-full bg-primary-500 flex items-center justify-center group-hover:bg-primary-600 transition-colors shadow-md shadow-primary-500/30">
                <Ear className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-base md:text-lg font-bold font-heading text-dark-900 leading-tight">
                  The Hearing <span className="text-primary-600">Matters</span>
                </span>
                <span className="text-[10px] md:text-xs text-dark-400 font-medium tracking-wide uppercase">
                  Digital Audiology Center
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-2">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    to={item.path}
                    className={`flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold transition-all duration-200 rounded-full ${
                      location.pathname === item.path || (item.children && item.children.some(c => location.pathname === c.path))
                        ? 'text-primary-600 bg-primary-50'
                        : 'text-dark-600 hover:text-dark-900 hover:bg-gray-100'
                    }`}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === item.label ? 'rotate-180' : ''}`} />
                    )}
                  </Link>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {item.children && activeDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-80 bg-white rounded-2xl shadow-2xl shadow-black/15 border border-gray-100 overflow-hidden"
                      >
                        <div className="p-3">
                          {item.children.map((child) => {
                            const Icon = child.icon
                            return (
                              <Link
                                key={child.path}
                                to={child.path}
                                className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-200 group/item ${
                                  location.pathname === child.path
                                    ? 'bg-primary-50 text-primary-700'
                                    : 'hover:bg-gray-50 text-dark-600'
                                }`}
                              >
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                                  location.pathname === child.path
                                    ? 'bg-primary-100 text-primary-600'
                                    : 'bg-gray-100 text-dark-400 group-hover/item:bg-primary-50 group-hover/item:text-primary-600'
                                }`}>
                                  <Icon className="w-5 h-5" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="font-semibold text-sm">{child.label}</p>
                                  <p className="text-xs text-dark-400 mt-0.5">{child.desc}</p>
                                </div>
                              </Link>
                            )
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-4 shrink-0">
              <Link
                to="/contact"
                className="hidden md:inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-bold px-6 py-3 rounded-full transition-all shadow-md shadow-primary-500/30 hover:shadow-lg hover:shadow-primary-500/40"
              >
                Book Appointment
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden w-11 h-11 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                {mobileOpen ? <X className="w-6 h-6 text-dark-700" /> : <Menu className="w-6 h-6 text-dark-700" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="lg:hidden mt-3 mx-4 md:mx-8 bg-white rounded-2xl shadow-xl shadow-black/10 border border-gray-200 overflow-hidden"
            >
              <div className="p-4 space-y-1">
                {navItems.map((item) => (
                  <div key={item.label}>
                    {item.children ? (
                      <>
                        <button
                          onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                          className="flex items-center justify-between w-full px-4 py-3 rounded-xl text-dark-700 font-medium hover:bg-gray-50"
                        >
                          {item.label}
                          <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === item.label ? 'rotate-180' : ''}`} />
                        </button>
                        <AnimatePresence>
                          {activeDropdown === item.label && (
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: 'auto' }}
                              exit={{ height: 0 }}
                              className="overflow-hidden pl-4"
                            >
                              {item.children.map((child) => {
                                const Icon = child.icon
                                return (
                                  <Link
                                    key={child.path}
                                    to={child.path}
                                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-dark-500 hover:text-primary-700 hover:bg-primary-50 transition-all"
                                  >
                                    <Icon className="w-4 h-4" />
                                    {child.label}
                                  </Link>
                                )
                              })}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        to={item.path}
                        className="flex items-center px-4 py-3 rounded-xl text-dark-700 font-medium hover:bg-gray-50"
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
                <div className="pt-3 border-t border-gray-100">
                  <Link to="/contact" className="btn-primary w-full text-center text-sm">
                    Book Appointment
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
