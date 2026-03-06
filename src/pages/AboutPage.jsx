import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  ArrowRight, Heart, Target, Eye, Shield, Award, Users,
  Sparkles, CheckCircle2, Ear, Star
} from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } })
}

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us | The Hearing Matters - Pakistan's Leading Audiology Center</title>
        <meta name="description" content="Learn about The Hearing Matters, Pakistan's most advanced digital hearing and audiology center providing comprehensive hearing solutions." />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-28 pb-16 md:pt-32 md:pb-28 mesh-gradient overflow-hidden">
        <div className="container-custom relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100/60 rounded-full text-primary-700 text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4" /> About Us
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-dark-950 leading-tight">
              Not Just a Clinic — A <span className="gradient-text">Digital Hearing Care</span> Authority
            </h1>
            <p className="text-lg text-dark-500 mt-6 leading-relaxed">
              The Hearing Matters is Pakistan's most advanced digital hearing and audiology center, combining cutting-edge diagnostic technology with compassionate, personalized patient care.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Target, title: 'Our Mission', desc: 'To provide accessible, advanced, and affordable hearing healthcare to every Pakistani citizen using international diagnostic standards and the latest hearing aid technology.' },
              { icon: Eye, title: 'Our Vision', desc: 'To become Pakistan\'s most trusted and technologically advanced audiology center, setting new standards in hearing healthcare across South Asia.' },
              { icon: Heart, title: 'Our Values', desc: 'Patient-first approach, clinical excellence, continuous innovation, transparency in care, and unwavering commitment to improving quality of life through better hearing.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl border border-gray-100 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-500/5 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center mb-5">
                  <item.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="font-heading font-bold text-xl text-dark-900 mb-3">{item.title}</h3>
                <p className="text-dark-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why We're Different */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-dark-950">
              What Makes Us <span className="gradient-text">Different</span>
            </h2>
            <p className="text-dark-500 mt-4 text-lg">
              We don't just sell hearing aids — we provide complete hearing care solutions with long-term follow-up support.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Only clinic in Pakistan with full BERA, ASSR & OAE diagnostic suite',
              'Certified Audioprosthologist leading all clinical decisions',
              'Real Ear Measurement for precision hearing aid fitting',
              'Custom ear mould fabrication lab in-house',
              'Home visit services across multiple cities',
              'Pediatric hearing specialist for children of all ages',
              '10+ international hearing aid brands under one roof',
              'Long-term follow-up and rehabilitation support',
              'Transparent pricing with no hidden charges',
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 p-5 rounded-xl bg-white border border-gray-100"
              >
                <CheckCircle2 className="w-5 h-5 text-primary-600 mt-0.5 shrink-0" />
                <span className="text-dark-700 font-medium text-sm">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-dark-950 text-white text-center">
        <div className="container-custom max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading">
            Experience the <span className="text-primary-400">Difference</span>
          </h2>
          <p className="text-white/50 mt-4 text-lg">
            Book your appointment today and discover why thousands of patients trust The Hearing Matters.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link to="/contact" className="btn-primary">Book Appointment <ArrowRight className="w-4 h-4" /></Link>
            <Link to="/team" className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 border border-white/30 text-white font-semibold rounded-full hover:bg-white/20 transition-all">Meet Our Team</Link>
          </div>
        </div>
      </section>
    </>
  )
}
