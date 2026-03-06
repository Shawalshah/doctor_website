import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import {
  ArrowRight, Sparkles, Activity, Ear, Baby, Zap,
  Volume2, HeadphonesIcon, Microscope, CheckCircle2,
  Clock, Shield, UserCheck
} from 'lucide-react'

const tests = [
  { icon: Activity, title: 'Pure Tone Audiometry', duration: '15-20 min', desc: 'Standard hearing test measuring thresholds at different frequencies using air and bone conduction.' },
  { icon: Ear, title: 'Tympanometry', duration: '5-10 min', desc: 'Quick test evaluating middle ear function, pressure, and eardrum mobility.' },
  { icon: Baby, title: 'OAE Testing', duration: '10 min', desc: 'Non-invasive test for newborn screening and outer hair cell function assessment.' },
  { icon: Zap, title: 'BERA Testing', duration: '30-45 min', desc: 'Objective test measuring brainstem auditory responses, ideal for infants.' },
  { icon: Microscope, title: 'ASSR Testing', duration: '30-45 min', desc: 'Frequency-specific threshold estimation for accurate hearing aid fitting.' },
  { icon: Volume2, title: 'Speech Audiometry', duration: '15-20 min', desc: 'Assesses speech recognition and discrimination ability in quiet and noise.' },
  { icon: HeadphonesIcon, title: 'Real Ear Measurement', duration: '15-20 min', desc: 'Verification of hearing aid output directly in the ear canal for precise fitting.' },
]

export default function HearingTestsPage() {
  return (
    <>
      <Helmet>
        <title>Hearing Tests | The Hearing Matters - PTA, BERA, ASSR, OAE Testing</title>
        <meta name="description" content="Comprehensive hearing tests including PTA, BERA, ASSR, OAE, Tympanometry, Speech Audiometry and Real Ear Measurement at The Hearing Matters." />
      </Helmet>

      <section className="relative pt-28 pb-16 md:pt-32 md:pb-28 mesh-gradient overflow-hidden">
        <div className="container-custom relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100/60 rounded-full text-primary-700 text-sm font-semibold mb-6">
              <Activity className="w-4 h-4" /> Hearing Tests
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-dark-950 leading-tight">
              Comprehensive <span className="gradient-text">Hearing Tests</span>
            </h1>
            <p className="text-lg text-dark-500 mt-6 leading-relaxed">
              We offer a complete range of diagnostic hearing tests using internationally calibrated equipment, ensuring the most accurate results for your hearing evaluation.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link to="/contact" className="btn-primary">Book Hearing Test <ArrowRight className="w-4 h-4" /></Link>
              <Link to="/online-hearing-test" className="btn-secondary">Try Free Online Test</Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-dark-950">
              Our <span className="gradient-text">Testing Suite</span>
            </h2>
          </div>

          <div className="space-y-6">
            {tests.map((test, i) => (
              <motion.div
                key={test.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group flex flex-col md:flex-row items-start gap-6 p-7 rounded-2xl border border-gray-100 bg-white hover:border-primary-200 hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary-50 group-hover:bg-primary-100 flex items-center justify-center shrink-0 transition-colors">
                  <test.icon className="w-7 h-7 text-primary-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="font-heading font-bold text-xl text-dark-900">{test.title}</h3>
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary-50 rounded-full text-primary-700 text-xs font-medium">
                      <Clock className="w-3 h-3" /> {test.duration}
                    </span>
                  </div>
                  <p className="text-dark-500 mt-2 leading-relaxed">{test.desc}</p>
                </div>
                <Link to="/contact" className="shrink-0 inline-flex items-center gap-2 text-primary-600 font-medium text-sm hover:gap-3 transition-all">
                  Book Now <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-dark-950 text-white text-center">
        <div className="container-custom max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading">
            Not Sure Which Test You Need?
          </h2>
          <p className="text-white/50 mt-4 text-lg">
            Our audiologists will recommend the right tests based on your symptoms and medical history.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link to="/contact" className="btn-primary">Consult an Audiologist <ArrowRight className="w-4 h-4" /></Link>
            <Link to="/online-hearing-test" className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 border border-white/30 text-white font-semibold rounded-full hover:bg-white/20 transition-all">Take Free Screening</Link>
          </div>
        </div>
      </section>
    </>
  )
}
