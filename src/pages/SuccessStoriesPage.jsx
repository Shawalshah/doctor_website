import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { ArrowRight, Star, Sparkles, Quote, MapPin } from 'lucide-react'

const stories = [
  {
    name: 'Ahmad Raza',
    age: 65,
    city: 'Islamabad',
    condition: 'Age-Related Hearing Loss',
    story: 'For years, I struggled to hear my grandchildren. The team at The Hearing Matters performed thorough BERA and PTA tests and fitted me with Oticon Real hearing aids. Now I can hear every word clearly. The difference is like night and day. The Real Ear Measurement ensured my aids were perfectly calibrated.',
    rating: 5,
  },
  {
    name: 'Fatima Khan',
    age: 32,
    city: 'Rawalpindi',
    condition: 'Pediatric Patient (Son, Age 2)',
    story: 'When my son failed his newborn hearing screening, I was devastated. The pediatric team at The Hearing Matters was incredibly supportive. They performed OAE and BERA tests, confirmed the diagnosis, and fitted him with Phonak Sky hearing aids. He is now 4 and developing his speech beautifully. I can never thank them enough.',
    rating: 5,
  },
  {
    name: 'Sajid Mehmood',
    age: 72,
    city: 'Lahore',
    condition: 'Severe Hearing Loss - Home Visit',
    story: 'My father is 72 and couldn\'t travel to the clinic. The home visit team came to our house with all the equipment. They tested his hearing, fitted him with Signia hearing aids, and programmed everything on-site. The service was exceptional - the same quality as a clinic visit but in our own home.',
    rating: 5,
  },
  {
    name: 'Aisha Begum',
    age: 45,
    city: 'Islamabad',
    condition: 'Tinnitus & Mild Hearing Loss',
    story: 'I had been suffering from constant ringing in my ears for over 3 years. After comprehensive testing, the audiologist recommended Starkey Evolv AI hearing aids with tinnitus management. Within weeks, my tinnitus became manageable and I could hear conversations clearly again.',
    rating: 5,
  },
  {
    name: 'Dr. Khalid Mahmood',
    age: 58,
    city: 'Rawalpindi',
    condition: 'Occupational Hearing Loss',
    story: 'As a retired army officer, years of exposure to loud environments damaged my hearing. The diagnostic lab at The Hearing Matters is truly world-class. The ASSR test gave precise frequency-specific data that helped them program my ReSound Omnia aids perfectly.',
    rating: 5,
  },
  {
    name: 'Zainab Ali',
    age: 28,
    city: 'Kashmir',
    condition: 'Congenital Hearing Loss',
    story: 'Born with hearing loss, I had been using basic hearing aids for years. When I upgraded to digital aids at The Hearing Matters, the improvement was incredible. Haroon Bashir personally ensured the programming was optimized for my specific hearing profile. Life-changing experience.',
    rating: 5,
  },
]

export default function SuccessStoriesPage() {
  return (
    <>
      <Helmet>
        <title>Patient Success Stories | The Hearing Matters - Real Testimonials</title>
        <meta name="description" content="Read real patient success stories and testimonials from The Hearing Matters. Discover how we've helped thousands improve their hearing." />
      </Helmet>

      <section className="relative pt-28 pb-16 md:pt-32 md:pb-28 mesh-gradient overflow-hidden">
        <div className="container-custom relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100/60 rounded-full text-primary-700 text-sm font-semibold mb-6">
              <Star className="w-4 h-4" /> Testimonials
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-dark-950 leading-tight">
              Patient <span className="gradient-text">Success Stories</span>
            </h1>
            <p className="text-lg text-dark-500 mt-6 leading-relaxed">
              Real stories from real patients whose lives have been transformed through better hearing.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {stories.map((story, i) => (
              <motion.div
                key={story.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow relative"
              >
                <Quote className="absolute top-6 right-6 w-10 h-10 text-primary-100" />
                <div className="flex gap-1 mb-4">
                  {[...Array(story.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-dark-500 leading-relaxed mb-6">"{story.story}"</p>
                <div className="flex items-center gap-4 pt-5 border-t border-gray-100">
                  <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center">
                    <span className="font-bold text-primary-700">{story.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-dark-900">{story.name}</p>
                    <div className="flex items-center gap-3 text-dark-400 text-xs mt-0.5">
                      <span>Age {story.age}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{story.city}</span>
                    </div>
                    <p className="text-primary-600 text-xs font-medium mt-0.5">{story.condition}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-dark-950 text-white text-center">
        <div className="container-custom max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading">
            Start Your <span className="text-primary-400">Success Story</span>
          </h2>
          <p className="text-white/50 mt-4 text-lg">
            Join the thousands who've regained their hearing with The Hearing Matters.
          </p>
          <Link to="/contact" className="btn-primary mt-8">Book Your Appointment <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </section>
    </>
  )
}
