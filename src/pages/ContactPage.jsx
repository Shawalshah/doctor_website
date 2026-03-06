import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import {
  ArrowRight, Sparkles, Phone, Mail, MapPin, Clock,
  User, Calendar, MessageSquare, Send, CheckCircle2,
  Ear, HeadphonesIcon
} from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', service: '', city: '', message: '', date: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <Helmet>
        <title>Contact & Book Appointment | The Hearing Matters</title>
        <meta name="description" content="Book your hearing test appointment at The Hearing Matters. Contact us by phone, email, WhatsApp or visit our clinic in Rawalpindi, Islamabad." />
      </Helmet>

      <section className="relative pt-28 pb-16 md:pt-32 md:pb-28 mesh-gradient overflow-hidden">
        <div className="container-custom relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100/60 rounded-full text-primary-700 text-sm font-semibold mb-6">
              <Calendar className="w-4 h-4" /> Book Appointment
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-dark-950 leading-tight">
              Contact Us & <span className="gradient-text">Book Appointment</span>
            </h1>
            <p className="text-lg text-dark-500 mt-6 leading-relaxed">
              Ready to start your journey to better hearing? Book your comprehensive hearing evaluation today.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-extrabold font-heading text-dark-950 mb-6">Get in Touch</h2>
                <div className="space-y-5">
                  <a href="tel:+923001234567" className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center shrink-0 group-hover:bg-primary-100 transition-colors">
                      <Phone className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-dark-900">Phone</p>
                      <p className="text-dark-500 text-sm">+92 300 1234567</p>
                    </div>
                  </a>
                  <a href="mailto:info@thehearingmatters.pk" className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center shrink-0 group-hover:bg-primary-100 transition-colors">
                      <Mail className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-dark-900">Email</p>
                      <p className="text-dark-500 text-sm">info@thehearingmatters.pk</p>
                    </div>
                  </a>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-dark-900">Location</p>
                      <p className="text-dark-500 text-sm">Main Office, Rawalpindi, Pakistan</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-dark-900">Working Hours</p>
                      <p className="text-dark-500 text-sm">Mon - Sat: 9:00 AM - 7:00 PM</p>
                      <p className="text-dark-400 text-xs">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="p-6 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/20">
                <h3 className="font-heading font-bold text-dark-900 mb-2">Quick WhatsApp Booking</h3>
                <p className="text-dark-500 text-sm mb-4">For the fastest response, message us directly on WhatsApp.</p>
                <a
                  href="https://wa.me/923001234567?text=Hello%2C%20I%20would%20like%20to%20book%20a%20hearing%20consultation"
                  target="_blank" rel="noopener noreferrer"
                  className="btn-whatsapp text-sm w-full justify-center"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  Chat on WhatsApp
                </a>
              </div>

              {/* Map placeholder */}
              <div className="rounded-2xl bg-gray-100 border border-gray-200 h-64 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-10 h-10 text-primary-300 mx-auto" />
                  <p className="text-dark-400 text-sm mt-2">Google Maps Integration</p>
                  <p className="text-dark-300 text-xs">Rawalpindi, Pakistan</p>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex items-center justify-center"
                >
                  <div className="text-center p-12 rounded-2xl bg-primary-50 border border-primary-100">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle2 className="w-10 h-10 text-green-600" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-extrabold font-heading text-dark-950 mb-3">Appointment Request Received!</h2>
                    <p className="text-dark-500 max-w-md mx-auto">
                      Thank you for choosing The Hearing Matters. Our team will contact you within 2 hours to confirm your appointment.
                    </p>
                    <a
                      href="https://wa.me/923001234567"
                      target="_blank" rel="noopener noreferrer"
                      className="btn-whatsapp mt-6"
                    >
                      Chat on WhatsApp for Faster Confirmation
                    </a>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl border border-gray-100 shadow-lg p-8 md:p-10"
                >
                  <h2 className="text-2xl font-extrabold font-heading text-dark-950 mb-2">Book Your Appointment</h2>
                  <p className="text-dark-400 text-sm mb-8">Fill in the form below and we'll get back to you within 2 hours.</p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-dark-700 mb-1.5">Full Name *</label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-300" />
                          <input
                            type="text" required placeholder="Your full name"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 text-dark-900 placeholder:text-dark-300 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-dark-700 mb-1.5">Phone Number *</label>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-300" />
                          <input
                            type="tel" required placeholder="+92 300 1234567"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 text-dark-900 placeholder:text-dark-300 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-dark-700 mb-1.5">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-300" />
                          <input
                            type="email" placeholder="your@email.com"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 text-dark-900 placeholder:text-dark-300 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-dark-700 mb-1.5">Preferred Date</label>
                        <div className="relative">
                          <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-300" />
                          <input
                            type="date"
                            value={formData.date}
                            onChange={(e) => setFormData({...formData, date: e.target.value})}
                            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 text-dark-900 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-dark-700 mb-1.5">Service Required *</label>
                        <div className="relative">
                          <Ear className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-300" />
                          <select
                            required
                            value={formData.service}
                            onChange={(e) => setFormData({...formData, service: e.target.value})}
                            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 text-dark-900 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all appearance-none bg-white"
                          >
                            <option value="">Select a service</option>
                            <option>Hearing Test (PTA)</option>
                            <option>BERA / ASSR Test</option>
                            <option>Hearing Aid Consultation</option>
                            <option>Hearing Aid Fitting</option>
                            <option>Pediatric Hearing Test</option>
                            <option>Home Visit Service</option>
                            <option>Hearing Aid Repair</option>
                            <option>Follow-up Visit</option>
                            <option>Other</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-dark-700 mb-1.5">City *</label>
                        <div className="relative">
                          <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-300" />
                          <select
                            required
                            value={formData.city}
                            onChange={(e) => setFormData({...formData, city: e.target.value})}
                            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 text-dark-900 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all appearance-none bg-white"
                          >
                            <option value="">Select city</option>
                            <option>Rawalpindi</option>
                            <option>Islamabad</option>
                            <option>Lahore</option>
                            <option>Kashmir</option>
                            <option>Other</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-dark-700 mb-1.5">Message / Additional Details</label>
                      <div className="relative">
                        <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-dark-300" />
                        <textarea
                          rows="4"
                          placeholder="Tell us about your hearing concerns..."
                          value={formData.message}
                          onChange={(e) => setFormData({...formData, message: e.target.value})}
                          className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 text-dark-900 placeholder:text-dark-300 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all resize-none"
                        />
                      </div>
                    </div>

                    <button type="submit" className="btn-primary w-full justify-center text-base py-4">
                      <Send className="w-5 h-5" /> Book Appointment
                    </button>
                    <p className="text-dark-300 text-xs text-center">
                      By submitting, you agree to our privacy policy. We'll never share your information.
                    </p>
                  </form>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
