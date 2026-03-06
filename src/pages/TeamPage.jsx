import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import {
  ArrowRight, Award, Star, UserCheck, Users
} from 'lucide-react'

const teamMembers = [
  {
    name: 'Haroon Bashir',
    initials: 'HB',
    role: 'Head Audioprosthologist',
    category: 'Clinical Audiologists',
    specialty: 'Digital Hearing Aid Programming',
    qualification: 'Certified Audioprosthologist',
    experience: '15+ Years Experience',
    skills: ['Hearing Aid Programming', 'Pediatric Care', 'REM'],
    philosophy: 'Every patient deserves to hear the world clearly. My approach combines precise diagnostics with personalized care to deliver the best hearing outcomes.',
    featured: true,
  },
  {
    name: 'Dr. Amna Khalid',
    initials: 'DAK',
    role: 'Senior Audiologist',
    category: 'Clinical Audiologists',
    specialty: 'Diagnostic Audiology',
    qualification: 'MS Audiology',
    experience: '10+ Years Experience',
    skills: ['PTA', 'Tympanometry', 'OAE'],
    philosophy: 'Accurate diagnosis is the foundation of effective treatment.',
  },
  {
    name: 'Dr. Fatima Zahra',
    initials: 'DFZ',
    role: 'Pediatric Audiologist',
    category: 'Pediatric Specialists',
    specialty: 'Newborn & Child Hearing',
    qualification: 'Pediatric Audiology Specialist',
    experience: '8+ Years Experience',
    skills: ['Newborn Screening', 'OAE', 'Play Audiometry'],
    philosophy: 'Early detection saves futures. Every child deserves the gift of sound.',
  },
  {
    name: 'Dr. Ahmed Raza',
    initials: 'DAR',
    role: 'Diagnostic Specialist',
    category: 'BERA & ASSR Experts',
    specialty: 'Electrophysiological Testing',
    qualification: 'BERA & ASSR Certified',
    experience: '12+ Years Experience',
    skills: ['BERA', 'ASSR', 'ABR Testing'],
    philosophy: 'Precision in diagnostics leads to precision in treatment.',
  },
  {
    name: 'Usman Ali',
    initials: 'UA',
    role: 'Programming Specialist',
    category: 'Hearing Aid Programming Specialists',
    specialty: 'Hearing Aid Programming & REM',
    qualification: 'Multi-brand Certified',
    experience: '7+ Years Experience',
    skills: ['Phonak', 'Oticon', 'Signia', 'ReSound'],
    philosophy: 'The right hearing aid, perfectly fitted, changes lives.',
  },
  {
    name: 'Sana Malik',
    initials: 'SM',
    role: 'Rehabilitation Counselor',
    category: 'Patient Rehabilitation Counselors',
    specialty: 'Patient Rehabilitation & Support',
    qualification: 'Hearing Rehabilitation Expert',
    experience: '6+ Years Experience',
    skills: ['Counseling', 'Follow-up Care', 'Communication Training'],
    philosophy: 'Hearing care doesn\'t end at fitting — it\'s a lifelong partnership.',
  },
]

const categories = [
  'All',
  'Clinical Audiologists',
  'Pediatric Specialists',
  'BERA & ASSR Experts',
  'Hearing Aid Programming Specialists',
  'Patient Rehabilitation Counselors',
]

export default function TeamPage() {
  return (
    <>
      <Helmet>
        <title>Our Expert Team | The Hearing Matters - Certified Audiologists</title>
        <meta name="description" content="Meet our expert team of certified audioprosthologists, audiologists, and hearing specialists at The Hearing Matters." />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-28 pb-16 md:pt-32 md:pb-28 mesh-gradient overflow-hidden">
        <div className="container-custom relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100/60 rounded-full text-primary-700 text-sm font-semibold mb-6">
              <Users className="w-4 h-4" /> Our Team
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-dark-950 leading-tight">
              Meet Our <span className="gradient-text">Expert Team</span>
            </h1>
            <p className="text-lg text-dark-500 mt-6 leading-relaxed">
              Our dedicated team of certified audiologists and hearing specialists brings together decades of combined experience in diagnostic audiology and hearing aid technology.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured - Haroon Bashir */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-3xl p-8 md:p-12 border border-primary-100"
          >
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <div className="w-full aspect-square max-w-sm mx-auto rounded-3xl bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center overflow-hidden">
                  <div className="w-32 h-32 rounded-full bg-white/80 flex items-center justify-center">
                    <span className="text-4xl font-bold text-primary-600">HB</span>
                  </div>
                </div>
              </div>
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary-100 rounded-full text-primary-700 text-xs font-semibold mb-4">
                  <Star className="w-3 h-3" /> Head of Clinic
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-dark-950">Haroon Bashir</h2>
                <p className="text-primary-600 font-semibold mt-1">Head Audioprosthologist</p>
                <p className="text-dark-600 text-sm mt-2">{teamMembers[0].specialty}</p>
                <p className="text-dark-500 mt-4 leading-relaxed italic">
                  "{teamMembers[0].philosophy}"
                </p>
                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-primary-600" />
                    <span className="text-dark-700 text-sm font-medium">{teamMembers[0].qualification}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <UserCheck className="w-5 h-5 text-primary-600" />
                    <span className="text-dark-700 text-sm font-medium">{teamMembers[0].experience}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-5">
                  {teamMembers[0].skills.map((skill) => (
                    <span key={skill} className="px-3 py-1.5 bg-white rounded-full text-xs font-medium text-dark-600 border border-gray-200">
                      {skill}
                    </span>
                  ))}
                </div>
                <Link to="/contact" className="btn-primary mt-8">
                  Book with Haroon <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-dark-950">
              Our <span className="gradient-text">Audiology Team</span>
            </h2>
            <p className="text-dark-500 mt-4 text-lg">
              Each member of our team is dedicated to providing exceptional hearing care.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.slice(1).map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:border-primary-200 transition-all"
              >
                {/* Photo placeholder */}
                <div className="h-48 bg-gradient-to-br from-primary-50 to-accent-50 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-white/80 flex items-center justify-center shadow-sm">
                    <span className="text-2xl font-bold text-primary-600">{member.initials}</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="font-heading font-bold text-xl text-dark-900">{member.name}</h3>
                  <p className="text-primary-600 font-semibold text-sm mt-1">{member.role}</p>
                  <p className="text-dark-500 text-sm mt-1">{member.specialty}</p>
                  
                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {member.skills.map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium text-dark-600">
                        {skill}
                      </span>
                    ))}
                  </div>
                  
                  {/* Book button */}
                  <Link 
                    to="/contact" 
                    className="inline-flex items-center gap-2 text-primary-600 font-semibold text-sm mt-5 hover:text-primary-700 transition-colors"
                  >
                    Book with Dr. <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-dark-950">
              Patient Care <span className="gradient-text">Philosophy</span>
            </h2>
            <p className="text-dark-500 mt-4 text-lg">
              What our team believes in
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.slice(1).map((member, i) => (
              <motion.div
                key={`philosophy-${member.name}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-6 rounded-2xl bg-gray-50 border border-gray-100"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                    <span className="text-sm font-bold text-primary-600">{member.initials}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-dark-900 text-sm">{member.name}</p>
                    <p className="text-primary-600 text-xs">{member.role}</p>
                  </div>
                </div>
                <p className="text-dark-500 text-sm leading-relaxed italic">"{member.philosophy}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-dark-950 text-white text-center">
        <div className="container-custom max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading">
            Ready to Meet Our <span className="text-primary-400">Experts?</span>
          </h2>
          <p className="text-white/60 mt-4 text-lg">
            Book a consultation with one of our certified audiologists today.
          </p>
          <Link to="/contact" className="btn-primary mt-8">
            Book Appointment <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
