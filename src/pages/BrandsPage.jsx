import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Ear, Award, ChevronRight, MapPin } from 'lucide-react'

const brands = [
  { name: 'Oticon', country: 'Denmark', slug: 'oticon', desc: 'Premium Danish brand known for BrainHearing™ technology.', logo: '/assets/hearing Aid brands/oticon-logo-light.svg' },
  { name: 'Phonak', country: 'Switzerland', slug: 'phonak', desc: 'Swiss innovation leader with universal Bluetooth connectivity.', logo: '/assets/hearing Aid brands/phonak-logo.svg' },
  { name: 'Signia', country: 'Germany', slug: 'signia', desc: 'German engineering with Own Voice Processing technology.', logo: '/assets/hearing Aid brands/Signia-logo.svg' },
  { name: 'Starkey', country: 'USA', slug: 'starkey', desc: 'American AI technology leader with health tracking features.', logo: '/assets/hearing Aid brands/starkey-logo.svg' },
  { name: 'ReSound', country: 'Denmark', slug: 'resound', desc: 'Smart hearing solutions with excellent streaming quality.', logo: '/assets/hearing Aid brands/resound-logo.svg' },
  { name: 'Unitron', country: 'Canada', slug: 'unitron', desc: 'Flexible technology with patient-focused features.', logo: '/assets/hearing Aid brands/image.png' },
  { name: 'Interton', country: 'Denmark', slug: 'interton', desc: 'Reliable hearing solutions with essential features.', logo: '/assets/hearing Aid brands/Interton-logo.png' },
  { name: 'Rexton', country: 'Germany', slug: 'rexton', desc: 'German quality with advanced speech understanding.', logo: '/assets/hearing Aid brands/REXTON - logo.svg' },
]

export default function BrandsPage() {
  return (
    <>
      <Helmet>
        <title>Hearing Aid Brands | The Hearing Matters - Oticon, Phonak, Signia, Starkey</title>
        <meta name="description" content="Explore 10+ international hearing aid brands including Oticon, Phonak, Signia, Starkey, ReSound and more at The Hearing Matters Pakistan." />
      </Helmet>

      <section className="relative pt-28 pb-16 md:pt-32 md:pb-28 mesh-gradient overflow-hidden">
        <div className="container-custom relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100/60 rounded-full text-primary-700 text-sm font-semibold mb-6">
              <Award className="w-4 h-4" /> Premium Brands
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-dark-950 leading-tight">
              International <span className="gradient-text">Hearing Aid Brands</span>
            </h1>
            <p className="text-lg text-dark-500 mt-6 leading-relaxed">
              We partner with the world's leading hearing aid manufacturers to bring you the most advanced hearing technology available in Pakistan.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link to="/hearing-aid-comparison" className="btn-primary">Compare All Brands <ArrowRight className="w-4 h-4" /></Link>
              <Link to="/contact" className="btn-secondary">Get Expert Advice</Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {brands.map((brand, i) => (
              <motion.div
                key={brand.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={`/hearing-aid-brands/${brand.slug}`}
                  className="group block rounded-2xl border border-gray-100 bg-white hover:border-primary-200 hover:shadow-xl hover:shadow-primary-500/5 transition-all overflow-hidden"
                >
                  <div className="h-32 bg-gray-50 flex items-center justify-center p-6">
                    <img 
                      src={brand.logo} 
                      alt={`${brand.name} logo`} 
                      className="max-h-16 max-w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-heading font-bold text-xl text-dark-900">{brand.name}</h3>
                    </div>
                    <div className="flex items-center gap-1 text-dark-400 text-xs mb-3">
                      <MapPin className="w-3 h-3" /> {brand.country}
                    </div>
                    <p className="text-dark-500 text-sm leading-relaxed mb-4">{brand.desc}</p>
                    <span className="inline-flex items-center gap-1 text-primary-600 text-sm font-medium group-hover:gap-2 transition-all">
                      View Details <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-dark-950 text-white text-center">
        <div className="container-custom max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading">
            Not Sure Which Brand Is Right?
          </h2>
          <p className="text-white/50 mt-4 text-lg">
            Our expert audiologists will recommend the perfect hearing aid based on your hearing profile, lifestyle, and budget.
          </p>
          <Link to="/contact" className="btn-primary mt-8">Get Expert Recommendation <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </section>
    </>
  )
}
