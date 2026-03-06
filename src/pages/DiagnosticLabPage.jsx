import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import {
  ArrowRight, Sparkles, Activity, Ear, Baby, Zap,
  Volume2, HeadphonesIcon, Wrench, TestTubes, Shield,
  CheckCircle2, Microscope
} from 'lucide-react'

const diagnosticServices = [
  {
    icon: Activity,
    title: 'Pure Tone Audiometry (PTA)',
    desc: 'Measures hearing thresholds across different frequencies to determine the type and degree of hearing loss.',
  },
  {
    icon: Ear,
    title: 'Tympanometry',
    desc: 'Evaluates middle ear pressure and function to detect fluid, infections, or eardrum perforations.',
  },
  {
    icon: Baby,
    title: 'Otoacoustic Emissions (OAE)',
    desc: 'Used for newborn and pediatric screening to assess inner ear (cochlear) function.',
  },
  {
    icon: Zap,
    title: 'Brainstem Evoked Response Audiometry (BERA)',
    desc: 'Objective hearing test for infants and special cases that measures auditory nerve responses.',
  },
  {
    icon: Microscope,
    title: 'Auditory Steady State Response (ASSR)',
    desc: 'Frequency-specific threshold testing providing detailed audiometric data for hearing aid fitting.',
  },
  {
    icon: Volume2,
    title: 'Speech Audiometry',
    desc: 'Measures speech clarity and discrimination ability to understand real-world hearing performance.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Real Ear Measurement (REM)',
    desc: 'Ensures accurate hearing aid fitting by measuring the actual sound delivered to the ear canal.',
  },
]

const labFacilities = [
  'Custom Ear Mould Fabrication',
  'Shell Repair & Modification',
  'Hearing Aid Programming Lab',
  'Battery & Accessories Center',
  'Moisture Removal & Drying Systems',
]

export default function DiagnosticLabPage() {
  return (
    <>
      <Helmet>
        <title>Advanced Diagnostic Lab | The Hearing Matters - BERA, ASSR, PTA Testing</title>
        <meta name="description" content="State-of-the-art audiology diagnostic laboratory with PTA, BERA, ASSR, OAE, Tympanometry & Real Ear Measurement at The Hearing Matters." />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-28 pb-16 md:pt-32 md:pb-28 mesh-gradient overflow-hidden">
        <div className="container-custom relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100/60 rounded-full text-primary-700 text-sm font-semibold mb-6">
              <TestTubes className="w-4 h-4" /> Advanced Lab
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-dark-950 leading-tight">
              Advanced Audiology <span className="gradient-text">Diagnostic Laboratory</span>
            </h1>
            <p className="text-lg text-dark-500 mt-6 leading-relaxed">
              Our state-of-the-art audiology lab provides accurate, reliable, and comprehensive hearing evaluation using international standards.
            </p>
            <Link to="/contact" className="btn-primary mt-8">
              Book a Diagnostic Test <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Diagnostic Services */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-dark-950">
              Diagnostic <span className="gradient-text">Services</span>
            </h2>
            <p className="text-dark-500 mt-4 text-lg">
              Complete audiological evaluation using the latest diagnostic equipment and international testing protocols.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {diagnosticServices.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group p-7 rounded-2xl border border-gray-100 bg-white hover:border-primary-200 hover:shadow-lg hover:shadow-primary-500/5 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary-50 group-hover:bg-primary-100 flex items-center justify-center mb-5 transition-colors">
                  <service.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="font-heading font-bold text-lg text-dark-900 mb-3">{service.title}</h3>
                <p className="text-dark-500 text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* In-House Lab */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100/60 rounded-full text-primary-700 text-sm font-semibold mb-6">
                <Wrench className="w-4 h-4" /> In-House Lab
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-dark-950">
                In-House Lab <span className="gradient-text">Facilities</span>
              </h2>
              <p className="text-dark-500 mt-4 text-lg leading-relaxed">
                Our comprehensive in-house laboratory allows us to provide same-day services for ear moulds, repairs, and programming adjustments.
              </p>
              <div className="mt-8 space-y-4">
                {labFacilities.map((facility, i) => (
                  <motion.div
                    key={facility}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-white border border-gray-100"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary-600 shrink-0" />
                    <span className="font-medium text-dark-700">{facility}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden">
                <img 
                  src="/assets/In-House Lab Facilities.jpg" 
                  alt="In-House Lab Facilities" 
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-dark-950 text-white text-center">
        <div className="container-custom max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading">
            Get Your Hearing <span className="text-primary-400">Tested Today</span>
          </h2>
          <p className="text-white/50 mt-4 text-lg">
            Our advanced diagnostic lab is equipped to provide the most accurate hearing evaluation available in Pakistan.
          </p>
          <Link to="/contact" className="btn-primary mt-8">
            Book Diagnostic Test <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
