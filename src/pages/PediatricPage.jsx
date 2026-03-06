import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import {
  ArrowRight, Baby, Sparkles, Heart, Ear, Zap,
  CheckCircle2, Shield, Clock, UserCheck, Star,
  Activity, Volume2
} from 'lucide-react'

const services = [
  { icon: Baby, title: 'Newborn Hearing Screening', desc: 'OAE-based screening for infants to detect hearing loss early in the critical development period.' },
  { icon: Zap, title: 'Pediatric BERA Testing', desc: 'Objective hearing assessment for infants and young children who cannot respond to standard tests.' },
  { icon: Activity, title: 'Pediatric Audiometry', desc: 'Age-appropriate hearing tests using play audiometry and visual reinforcement techniques.' },
  { icon: Ear, title: 'Hearing Aid Fitting for Children', desc: 'Expert fitting of pediatric hearing aids with special consideration for growing ears.' },
  { icon: Volume2, title: 'Speech & Language Support', desc: 'Guidance and referral for speech therapy and language development programs.' },
  { icon: Heart, title: 'Family Counseling', desc: 'Support and education for parents and families of children with hearing loss.' },
]

const milestones = [
  { age: '0-3 months', milestone: 'Newborn hearing screening should be completed' },
  { age: '3-6 months', milestone: 'Diagnostic evaluation if screening is failed' },
  { age: '6 months', milestone: 'Hearing aid fitting if loss is confirmed' },
  { age: '12 months', milestone: 'First words should be emerging with intervention' },
  { age: '2-3 years', milestone: 'Regular audiological monitoring and adjustment' },
  { age: 'Ongoing', milestone: 'Annual hearing check-ups through childhood' },
]

export default function PediatricPage() {
  return (
    <>
      <Helmet>
        <title>Pediatric Hearing Care | The Hearing Matters - Children's Audiology</title>
        <meta name="description" content="Specialized pediatric hearing care for children. Newborn screening, BERA testing, hearing aid fitting for kids at The Hearing Matters Pakistan." />
      </Helmet>

      <section className="relative pt-28 pb-16 md:pt-32 md:pb-28 mesh-gradient overflow-hidden">
        <div className="container-custom relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100/60 rounded-full text-primary-700 text-sm font-semibold mb-6">
              <Baby className="w-4 h-4" /> Pediatric Care
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-dark-950 leading-tight">
              Pediatric <span className="gradient-text">Hearing Care</span>
            </h1>
            <p className="text-lg text-dark-500 mt-6 leading-relaxed">
              Early detection of hearing loss is critical for your child's speech, language, and cognitive development. Our pediatric specialists provide comprehensive hearing care for children of all ages.
            </p>
            <Link to="/contact" className="btn-primary mt-8">Book Pediatric Appointment <ArrowRight className="w-4 h-4" /></Link>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-dark-950">
              Pediatric <span className="gradient-text">Services</span>
            </h2>
            <p className="text-dark-500 mt-4 text-lg">
              Specialized hearing care designed specifically for infants, toddlers, and children.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group p-7 rounded-2xl border border-gray-100 hover:border-primary-200 hover:shadow-lg transition-all"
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

      {/* Milestones */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-dark-950">
                Hearing <span className="gradient-text">Milestones</span>
              </h2>
              <p className="text-dark-500 mt-4 text-lg">Important hearing and intervention milestones for your child.</p>
            </div>

            <div className="space-y-4">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.age}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4 p-5 rounded-xl bg-white border border-gray-100"
                >
                  <div className="w-20 shrink-0 text-center">
                    <span className="inline-block px-3 py-1.5 bg-primary-50 text-primary-700 rounded-lg text-sm font-bold">{m.age}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary-600 mt-0.5 shrink-0" />
                    <span className="text-dark-700 font-medium">{m.milestone}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-dark-950 text-white text-center">
        <div className="container-custom max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading">
            Concerned About Your Child's <span className="text-primary-400">Hearing?</span>
          </h2>
          <p className="text-white/50 mt-4 text-lg">
            Early intervention is key. Book a pediatric hearing evaluation today.
          </p>
          <Link to="/contact" className="btn-primary mt-8">Schedule Pediatric Evaluation <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </section>
    </>
  )
}
