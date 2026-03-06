import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import {
  ArrowRight, Home, Sparkles, MapPin, Ear, Wrench,
  UserCheck, Heart, CheckCircle2, Phone, Clock, Shield,
  Stethoscope, HeadphonesIcon
} from 'lucide-react'

const services = [
  { icon: Stethoscope, title: 'Home Hearing Testing', desc: 'Complete audiological evaluation conducted in the comfort of your home.' },
  { icon: Ear, title: 'Hearing Aid Fitting', desc: 'Professional fitting and first-time setup of your new hearing aids at home.' },
  { icon: Wrench, title: 'Programming & Fine-Tuning', desc: 'Adjustment and optimization of your existing hearing aids.' },
  { icon: UserCheck, title: 'Elderly Patient Support', desc: 'Specialized care for elderly patients who have difficulty traveling to our clinic.' },
  { icon: Heart, title: 'Hospital Visit Services', desc: 'Hearing assessment and aid fitting for hospitalized patients.' },
  { icon: HeadphonesIcon, title: 'Follow-up Care', desc: 'Regular check-ups and maintenance visits at your doorstep.' },
]

const cities = [
  { name: 'Rawalpindi', desc: 'Full coverage across all areas of Rawalpindi' },
  { name: 'Islamabad', desc: 'Comprehensive service in all sectors of Islamabad' },
  { name: 'Lahore', desc: 'Selected areas with scheduled visit days' },
  { name: 'Kashmir Region', desc: 'Available on appointment basis for special cases' },
]

export default function HomeVisitPage() {
  return (
    <>
      <Helmet>
        <title>Home Visit Hearing Services | The Hearing Matters - Doorstep Care</title>
        <meta name="description" content="Professional hearing care at your doorstep. Home hearing tests, hearing aid fitting, and elderly support in Rawalpindi, Islamabad, Lahore." />
      </Helmet>

      <section className="relative pt-28 pb-16 md:pt-32 md:pb-28 mesh-gradient overflow-hidden">
        <div className="container-custom relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100/60 rounded-full text-primary-700 text-sm font-semibold mb-6">
              <Home className="w-4 h-4" /> Home Services
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-dark-950 leading-tight">
              Professional Hearing Care <span className="gradient-text">at Your Doorstep</span>
            </h1>
            <p className="text-lg text-dark-500 mt-6 leading-relaxed">
              Can't visit our clinic? We'll bring our expertise to you. Our home visit service provides the same quality care you'd receive at our center, right in the comfort of your home.
            </p>
            <Link to="/contact" className="btn-primary mt-8">Book Home Visit <ArrowRight className="w-4 h-4" /></Link>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-dark-950">
              Home Visit <span className="gradient-text">Services</span>
            </h2>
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

      {/* Service Areas */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-dark-950">
              Service <span className="gradient-text">Areas</span>
            </h2>
            <p className="text-dark-500 mt-4 text-lg">
              We currently provide home visit services in the following cities and regions.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {cities.map((city, i) => (
              <motion.div
                key={city.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-2xl bg-white border border-gray-100 hover:border-primary-200 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary-50 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-heading font-bold text-dark-900 text-lg">{city.name}</h3>
                <p className="text-dark-400 text-sm mt-2">{city.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-dark-950">
              How It <span className="gradient-text">Works</span>
            </h2>
          </div>

          <div className="space-y-0">
            {[
              { step: '01', title: 'Book Your Visit', desc: 'Call us or fill the form to schedule your preferred date and time.' },
              { step: '02', title: 'Confirmation', desc: 'Our team confirms your appointment and shares the assigned audiologist details.' },
              { step: '03', title: 'Home Assessment', desc: 'Our audiologist arrives with portable equipment and performs a complete evaluation.' },
              { step: '04', title: 'Follow-Up Plan', desc: 'Receive your results, recommendations, and a follow-up care plan.' },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-6 p-6"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary-50 border-2 border-primary-200 flex items-center justify-center shrink-0">
                  <span className="text-primary-700 font-extrabold font-heading text-lg">{item.step}</span>
                </div>
                <div className="pb-6 border-b border-gray-100 flex-1">
                  <h3 className="font-heading font-bold text-xl text-dark-900">{item.title}</h3>
                  <p className="text-dark-500 mt-1">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-dark-950 text-white text-center">
        <div className="container-custom max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading">
            Book Your <span className="text-primary-400">Home Visit</span> Today
          </h2>
          <p className="text-white/50 mt-4 text-lg">
            Professional hearing care in the comfort of your own home.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link to="/contact" className="btn-primary">Book Home Visit <ArrowRight className="w-4 h-4" /></Link>
            <a href="tel:+923001234567" className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 border border-white/30 text-white font-semibold rounded-full hover:bg-white/20 transition-all">
              <Phone className="w-4 h-4" /> Call Now
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
