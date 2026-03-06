import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import {
  ArrowRight, Play, ShieldCheck, Award, Ear, Stethoscope,
  Activity, Baby, Wrench, Home, UserCheck, Microscope,
  Zap, Heart, Star, ChevronRight, CheckCircle2, Sparkles,
  TestTubes, HeadphonesIcon, Volume2
} from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }
  })
}

function AnimatedSection({ children, className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={fadeUp}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function StatCounter({ end, suffix = '', label, icon: Icon }) {
  const [ref, inView] = useInView({ threshold: 0.5, triggerOnce: true })
  return (
    <div ref={ref} className="text-center">
      <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary-100 flex items-center justify-center">
        <Icon className="w-7 h-7 text-primary-600" />
      </div>
      <div className="text-4xl md:text-5xl font-extrabold font-heading gradient-text">
        {inView ? <CountUp end={end} duration={2.5} separator="," /> : '0'}{suffix}
      </div>
      <p className="text-dark-500 text-sm font-medium mt-2">{label}</p>
    </div>
  )
}

const trustBadges = [
  { icon: ShieldCheck, label: 'Certified Audioprosthologist' },
  { icon: Microscope, label: 'Advanced BERA & ASSR Lab' },
  { icon: Award, label: '10+ International Brands' },
  { icon: Heart, label: '1000+ Patients Served' },
]

const whyChooseUs = [
  { icon: TestTubes, title: 'Advanced Diagnostic Equipment', desc: 'State-of-the-art PTA, BERA, ASSR, OAE & Tympanometry' },
  { icon: Activity, title: 'Real Ear Measurement Precision', desc: 'Accurate hearing aid fitting with REM technology' },
  { icon: Baby, title: 'Pediatric & Adult Care', desc: 'Specialized care for all ages from newborn screening to elderly' },
  { icon: Wrench, title: 'Custom Ear Mould Lab', desc: 'In-house fabrication, repair & modification services' },
  { icon: Zap, title: 'Professional Programming', desc: 'Digital hearing aid programming & precision repairs' },
  { icon: Home, title: 'Home Visit Services', desc: 'Professional hearing care at your doorstep' },
  { icon: UserCheck, title: 'Personalized Treatment', desc: 'Individual treatment plans tailored to your needs' },
]

const brands = [
  { name: 'Oticon', country: 'Denmark', slug: 'oticon', logo: '/assets/hearing Aid brands/oticon-logo-light.svg' },
  { name: 'Phonak', country: 'Switzerland', slug: 'phonak', logo: '/assets/hearing Aid brands/phonak-logo.svg' },
  { name: 'Signia', country: 'Germany', slug: 'signia', logo: '/assets/hearing Aid brands/Signia-logo.svg' },
  { name: 'Starkey', country: 'USA', slug: 'starkey', logo: '/assets/hearing Aid brands/starkey-logo.svg' },
  { name: 'ReSound', country: 'Denmark', slug: 'resound', logo: '/assets/hearing Aid brands/resound-logo.svg' },
  { name: 'Unitron', country: 'Canada', slug: 'unitron', logo: '/assets/hearing Aid brands/image.png' },
  { name: 'Interton', country: 'Denmark', slug: 'interton', logo: '/assets/hearing Aid brands/Interton-logo.png' },
  { name: 'Rexton', country: 'Germany', slug: 'rexton', logo: '/assets/hearing Aid brands/REXTON - logo.svg' },
]

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>The Hearing Matters | Pakistan's Leading Digital Hearing & Audiology Center</title>
        <meta name="description" content="Pakistan's Most Advanced Digital Hearing & Audiology Center. Comprehensive Hearing Tests, Pediatric Specialists, International Hearing Aid Brands, Home Services Available." />
      </Helmet>

      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] overflow-hidden" style={{ backgroundColor: '#DCF7F3' }}>
        {/* Background Image - Desktop Only */}
        <div className="absolute inset-0 hidden lg:flex items-center justify-end">
          <img 
            src="/assets/Desktop - 4-optimized.webp" 
            alt="Hero Background" 
            className="h-[120%] w-auto object-contain"
          />
        </div>
        
        <div className="container-custom relative z-10 pt-24 pb-12 md:pt-28 md:pb-16 lg:pt-36 lg:pb-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="px-5 md:px-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3.5 py-2 bg-white/90 backdrop-blur-sm rounded-full text-primary-600 text-xs font-semibold mb-6 shadow-sm border border-primary-100"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Pakistan's #1 Digital Audiology Center
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-[2.1rem] leading-[1.15] md:text-4xl lg:text-5xl xl:text-6xl font-extrabold font-heading tracking-tight text-dark-900 mb-5"
              >
                Pakistan's Most Advanced{' '}
                <span className="gradient-text">Digital Hearing</span>{' '}
                & Audiology Center
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-[0.95rem] leading-[1.6] md:text-base lg:text-lg text-gray-600 mb-7"
              >
                Comprehensive Hearing Tests • Pediatric Specialists • International Hearing Aid Brands • Home Services Available
              </motion.p>

              {/* Buttons - Desktop */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="hidden md:flex flex-wrap gap-3 mt-7"
              >
                <Link to="/contact" className="btn-primary">
                  Book Hearing Test
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/online-hearing-test" className="btn-secondary">
                  <HeadphonesIcon className="w-4 h-4" />
                  Free Online Screening
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="hidden md:block mt-4"
              >
                <a
                  href="https://wa.me/923001234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  WhatsApp Consultation
                </a>
              </motion.div>

              {/* Buttons - Mobile */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="md:hidden space-y-2.5 overflow-hidden"
              >
                {/* First row - 2 buttons side by side */}
                <div className="flex gap-2 w-full">
                  <Link 
                    to="/contact" 
                    className="w-1/2 inline-flex items-center justify-center gap-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3.5 rounded-full transition-all shadow-md text-xs"
                  >
                    <span>Book Hearing Test</span>
                    <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
                  </Link>
                  <Link 
                    to="/online-hearing-test" 
                    className="w-1/2 inline-flex items-center justify-center gap-1 bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3.5 rounded-full transition-all shadow-md text-xs border border-gray-200"
                  >
                    <HeadphonesIcon className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>Free Online Screening</span>
                  </Link>
                </div>
                
                {/* Second row - WhatsApp full width */}
                <a
                  href="https://wa.me/923001234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white font-semibold py-3.5 rounded-full transition-all shadow-md text-xs"
                >
                  <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  WhatsApp Consultation
                </a>
              </motion.div>

              {/* Trust indicators - mobile optimized */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center md:gap-5 mt-7 pt-6 border-t border-gray-200/70"
              >
                <div className="flex items-center justify-between md:justify-start md:gap-5">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="text-sm font-bold text-dark-900">4.9/5</span>
                    <span className="text-xs text-gray-500">rating</span>
                  </div>
                  <div className="w-px h-4 bg-gray-200 md:hidden" />
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-primary-600" />
                    <span className="text-sm font-semibold text-dark-700">15,000+ patients</span>
                  </div>
                </div>
                <div className="w-px h-4 bg-gray-200 hidden md:block" />
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-gray-600">Certified specialists</span>
                </div>
              </motion.div>

              {/* Mobile Image - Below content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="md:hidden mt-8"
              >
                <img 
                  src="/assets/img-optimized.webp" 
                  alt="Professional Audiologist" 
                  className="w-full h-auto"
                  loading="lazy"
                />
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {trustBadges.map((badge, i) => (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 md:gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-50 border border-primary-100 flex items-center justify-center shrink-0">
                  <badge.icon className="w-6 h-6 text-primary-600" />
                </div>
                <span className="text-dark-700 font-semibold text-sm leading-tight">{badge.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS COUNTERS */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <StatCounter end={1000} suffix="+" label="Patients Tested" icon={UserCheck} />
            <StatCounter end={800} suffix="+" label="Devices Fitted" icon={Ear} />
            <StatCounter end={10} suffix="+" label="Years of Experience" icon={Award} />
            <StatCounter end={10} suffix="+" label="International Brands" icon={Star} />
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 rounded-full text-primary-700 text-sm font-semibold mb-4">
                <Sparkles className="w-4 h-4" /> Why Choose Us
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold font-heading text-dark-950 mt-3">
                Why Choose <span className="gradient-text">The Hearing Matters</span>
              </h2>
              <p className="text-dark-500 mt-5 text-lg leading-relaxed">
                At The Hearing Matters, we combine advanced diagnostic technology with compassionate patient care. Our clinic provides complete audiology services under one roof — from hearing tests to digital hearing aid programming and long-term follow-up support.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {whyChooseUs.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group p-6 rounded-2xl border border-gray-100 bg-white hover:bg-primary-50/50 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-500/5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-50 group-hover:bg-primary-100 flex items-center justify-center mb-4 transition-colors">
                  <item.icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-heading font-bold text-dark-900 mb-2">{item.title}</h3>
                <p className="text-dark-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="section-padding bg-dark-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-60 bg-primary-500/10 blur-3xl rounded-full" />
        </div>
        <div className="container-custom relative z-10">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-primary-300 text-sm font-semibold mb-4">
                <Stethoscope className="w-4 h-4" /> Our Services
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold font-heading mt-3">
                Complete Audiology <span className="text-primary-400">Solutions</span>
              </h2>
              <p className="text-white/50 mt-5 text-lg">
                From diagnostic testing to hearing aid fitting and rehabilitation, we provide end-to-end hearing care.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: TestTubes, title: 'Advanced Diagnostic Lab', desc: 'PTA, BERA, ASSR, OAE, Tympanometry & Speech Audiometry', link: '/diagnostic-lab' },
              { icon: HeadphonesIcon, title: 'Online Hearing Test', desc: 'Free screening test you can take from the comfort of your home', link: '/online-hearing-test' },
              { icon: Ear, title: 'Hearing Aid Fitting', desc: 'Expert fitting with Real Ear Measurement for precision results', link: '/hearing-aid-brands' },
              { icon: Baby, title: 'Pediatric Hearing Care', desc: 'Specialized newborn screening and child hearing management', link: '/pediatric-hearing-care' },
              { icon: Home, title: 'Home Visit Services', desc: 'Professional hearing care at your doorstep across multiple cities', link: '/home-visit-services' },
              { icon: Wrench, title: 'Repairs & Programming', desc: 'In-house hearing aid programming, repairs & custom ear moulds', link: '/diagnostic-lab' },
            ].map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  to={service.link}
                  className="group block p-7 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary-500/30 transition-all duration-300 h-full"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center mb-4 group-hover:bg-primary-500/30 transition-colors">
                    <service.icon className="w-6 h-6 text-primary-400" />
                  </div>
                  <h3 className="font-heading font-bold text-lg mb-2 group-hover:text-primary-300 transition-colors">{service.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed mb-4">{service.desc}</p>
                  <span className="inline-flex items-center gap-2 text-primary-400 text-sm font-medium group-hover:gap-3 transition-all">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BRANDS SHOWCASE */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 rounded-full text-primary-700 text-sm font-semibold mb-4">
                <Award className="w-4 h-4" /> Premium Brands
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold font-heading text-dark-950 mt-3">
                International <span className="gradient-text">Hearing Aid Brands</span>
              </h2>
              <p className="text-dark-500 mt-5 text-lg">
                We offer 10+ internationally acclaimed hearing aid brands to find the perfect match for your hearing needs.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {brands.map((brand, i) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={`/hearing-aid-brands/${brand.slug}`}
                  className="group block p-6 md:p-8 rounded-2xl border border-gray-100 bg-white hover:border-primary-200 hover:shadow-xl hover:shadow-primary-500/5 transition-all duration-300 text-center"
                >
                  <div className="h-16 mx-auto mb-4 flex items-center justify-center">
                    <img 
                      src={brand.logo} 
                      alt={`${brand.name} logo`} 
                      className="max-h-12 max-w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="font-heading font-bold text-dark-900 text-lg">{brand.name}</h3>
                  <p className="text-dark-400 text-sm mt-1">{brand.country}</p>
                  <span className="inline-flex items-center gap-1 text-primary-600 text-sm font-medium mt-3 opacity-0 group-hover:opacity-100 transition-all">
                    View Details <ChevronRight className="w-4 h-4" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/hearing-aid-brands" className="btn-secondary">
              View All Brands <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ONLINE HEARING TEST CTA */}
      <section className="section-padding animated-gradient">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <AnimatedSection>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100/60 backdrop-blur-sm rounded-full text-primary-700 text-sm font-semibold mb-6">
                <HeadphonesIcon className="w-4 h-4" /> Free Hearing Screening
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold font-heading text-dark-950">
                Take Your Free <span className="gradient-text">Online Hearing Test</span>
              </h2>
              <p className="text-dark-500 mt-5 text-lg max-w-2xl mx-auto leading-relaxed">
                Not sure about your hearing? Take our quick online screening test from the comfort of your home. It takes just 5 minutes and gives you instant results.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mt-8">
                <Link to="/online-hearing-test" className="btn-primary text-base">
                  Start Free Test Now <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/hearing-tests" className="btn-secondary text-base">
                  Learn About Our Tests
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL PREVIEW */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 rounded-full text-primary-700 text-sm font-semibold mb-4">
                <Star className="w-4 h-4" /> Patient Stories
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold font-heading text-dark-950 mt-3">
                What Our <span className="gradient-text">Patients Say</span>
              </h2>
            </div>
          </AnimatedSection>

          <div className="overflow-hidden">
            <motion.div 
              className="flex gap-6"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ 
                x: { 
                  repeat: Infinity, 
                  repeatType: 'loop', 
                  duration: 24, 
                  ease: 'linear' 
                } 
              }}
            >
              {[
                { name: 'Ahmad R.', city: 'Islamabad', text: 'The team at The Hearing Matters changed my life. After years of struggling, I can finally hear clearly with my new hearing aids. The BERA testing was thorough and professional.' },
                { name: 'Fatima K.', city: 'Rawalpindi', text: 'My son was diagnosed with hearing loss at age 2. The pediatric team here was incredibly caring and professional. They fitted him perfectly and now he is developing normally.' },
                { name: 'Sajid M.', city: 'Lahore', text: 'I was amazed by the home visit service. The audiologist came to my father\'s home, tested his hearing, and fitted his hearing aid - all with the same care as a clinic visit.' },
                { name: 'Zainab A.', city: 'Karachi', text: 'Excellent service and very professional staff. The hearing aids they recommended have completely transformed my daily life. Highly recommend their services!' },
                { name: 'Hassan T.', city: 'Faisalabad', text: 'The diagnostic tests were comprehensive and the team explained everything clearly. I felt confident in their expertise from the very first visit.' },
                { name: 'Ahmad R.', city: 'Islamabad', text: 'The team at The Hearing Matters changed my life. After years of struggling, I can finally hear clearly with my new hearing aids. The BERA testing was thorough and professional.' },
                { name: 'Fatima K.', city: 'Rawalpindi', text: 'My son was diagnosed with hearing loss at age 2. The pediatric team here was incredibly caring and professional. They fitted him perfectly and now he is developing normally.' },
                { name: 'Sajid M.', city: 'Lahore', text: 'I was amazed by the home visit service. The audiologist came to my father\'s home, tested his hearing, and fitted his hearing aid - all with the same care as a clinic visit.' },
                { name: 'Zainab A.', city: 'Karachi', text: 'Excellent service and very professional staff. The hearing aids they recommended have completely transformed my daily life. Highly recommend their services!' },
                { name: 'Hassan T.', city: 'Faisalabad', text: 'The diagnostic tests were comprehensive and the team explained everything clearly. I felt confident in their expertise from the very first visit.' },
              ].map((testimonial, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-[320px] md:w-[380px] p-7 rounded-2xl border border-gray-100 bg-white hover:shadow-lg transition-shadow"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-dark-500 text-sm leading-relaxed mb-5">"{testimonial.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                      <span className="font-bold text-primary-700 text-sm">{testimonial.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-dark-900 text-sm">{testimonial.name}</p>
                      <p className="text-dark-400 text-xs">{testimonial.city}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="text-center mt-10">
            <Link to="/success-stories" className="btn-secondary">
              Read All Stories <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
