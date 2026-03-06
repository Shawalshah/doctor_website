import { Link } from 'react-router-dom'
import { Ear, Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube, Linkedin, ArrowRight } from 'lucide-react'

const quickLinks = [
  { label: 'About Us', path: '/about' },
  { label: 'Our Team', path: '/team' },
  { label: 'Diagnostic Lab', path: '/diagnostic-lab' },
  { label: 'Hearing Tests', path: '/hearing-tests' },
  { label: 'Online Hearing Test', path: '/online-hearing-test' },
]

const serviceLinks = [
  { label: 'Hearing Aid Brands', path: '/hearing-aid-brands' },
  { label: 'Compare Hearing Aids', path: '/hearing-aid-comparison' },
  { label: 'Pediatric Care', path: '/pediatric-hearing-care' },
  { label: 'Home Visit Services', path: '/home-visit-services' },
  { label: 'Patient Stories', path: '/success-stories' },
]

export default function Footer() {
  return (
    <footer className="bg-dark-950 text-white relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-primary-500/5 blur-3xl rounded-full" />

      {/* CTA Banner */}
      <div className="container-custom">
        <div className="relative -mt-0 pt-16 pb-8">
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold font-heading">Ready to Hear Better?</h3>
              <p className="text-primary-100 mt-2">Book your comprehensive hearing evaluation today.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-primary-700 font-semibold rounded-full hover:bg-primary-50 transition-all">
                Book Appointment <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="tel:+923001234567" className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-all">
                <Phone className="w-4 h-4" /> Call Now
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-custom py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-5">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
              <Ear className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-extrabold font-heading">The Hearing Matters</span>
              <p className="text-xs text-white/40 tracking-wider uppercase">Digital Audiology Center</p>
            </div>
          </Link>
          <p className="text-white/50 text-sm leading-relaxed">
            Pakistan's most advanced digital hearing and audiology center providing comprehensive hearing solutions with international standards.
          </p>
          <div className="flex gap-3">
            {[Facebook, Instagram, Youtube, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 hover:bg-primary-500/20 border border-white/10 flex items-center justify-center text-white/50 hover:text-primary-400 transition-all">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading font-bold text-lg mb-5">Quick Links</h4>
          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="text-white/50 hover:text-primary-400 text-sm transition-colors flex items-center gap-2 group">
                  <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-heading font-bold text-lg mb-5">Services</h4>
          <ul className="space-y-3">
            {serviceLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="text-white/50 hover:text-primary-400 text-sm transition-colors flex items-center gap-2 group">
                  <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-heading font-bold text-lg mb-5">Contact Us</h4>
          <div className="space-y-4">
            <a href="tel:+923001234567" className="flex items-start gap-3 text-white/50 hover:text-primary-400 text-sm transition-colors">
              <Phone className="w-4 h-4 mt-0.5 shrink-0" />
              <span>+92 300 1234567</span>
            </a>
            <a href="mailto:info@thehearingmatters.pk" className="flex items-start gap-3 text-white/50 hover:text-primary-400 text-sm transition-colors">
              <Mail className="w-4 h-4 mt-0.5 shrink-0" />
              <span>info@thehearingmatters.pk</span>
            </a>
            <div className="flex items-start gap-3 text-white/50 text-sm">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
              <span>Main Office, Rawalpindi, Pakistan</span>
            </div>
            <div className="flex items-start gap-3 text-white/50 text-sm">
              <Clock className="w-4 h-4 mt-0.5 shrink-0" />
              <span>Mon - Sat: 9:00 AM - 7:00 PM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="container-custom py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-white/30 text-sm">
          <p>&copy; {new Date().getFullYear()} The Hearing Matters. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white/60 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
