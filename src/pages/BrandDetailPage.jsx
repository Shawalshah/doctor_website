import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import {
  ArrowRight, ArrowLeft, Ear, MapPin, Bluetooth, BatteryCharging,
  Baby, Brain, HeadphonesIcon, CheckCircle2, Download, Award,
  Sparkles, ChevronRight, Zap, Volume2, Smartphone, Heart
} from 'lucide-react'

const brandsData = {
  oticon: {
    name: 'Oticon', country: 'Denmark', logo: '/assets/hearing Aid brands/oticon-logo-light.svg',
    about: 'Premium Danish brand known for BrainHearing™ technology. Oticon hearing aids are designed to support the brain\'s natural way of processing sound, delivering a more natural and effortless listening experience.',
    models: [
      { name: 'Xceed', level: 'Premium', best: 'Severe-Profound Loss', image: '/assets/Products/Exceed - Oticon.png' },
      { name: 'Real', level: 'Premium', best: 'All Types of Loss', image: '/assets/Products/Real - Oticon.png' },
      { name: 'Play PX', level: 'Pediatric', best: 'Children', image: '/assets/Products/PlayPX - Oticon.png' },
    ],
    features: ['Advanced AI Processing', 'Rechargeable Battery', 'Bluetooth Connectivity', 'Pediatric-Friendly Options', 'BrainHearing™ Technology', '360° Sound Processing'],
    bestFor: 'Patients seeking premium technology with advanced AI sound processing and natural hearing experience.',
    priceRange: 'PKR 80,000 - PKR 600,000',
  },
  phonak: {
    name: 'Phonak', country: 'Switzerland', logo: '/assets/hearing Aid brands/phonak-logo.svg',
    about: 'Swiss innovation leader delivering exceptional hearing performance. Phonak is renowned for strong speech clarity and universal Bluetooth connectivity across all devices.',
    models: [
      { name: 'Audeo Lumity', level: 'Premium', best: 'Mild-Severe Loss', image: '/assets/Products/audeo lumity - phonak.png' },
      { name: 'Naida Paradise', level: 'Power', best: 'Severe-Profound Loss', image: '/assets/Products/naida paradise - phonak.png' },
      { name: 'Sky', level: 'Pediatric', best: 'Children', image: '/assets/Products/sky - phonak.png' },
    ],
    features: ['Strong Speech Clarity', 'Universal Bluetooth', 'Rechargeable', 'AutoSense OS', 'Roger Technology Compatible', 'Tap Control'],
    bestFor: 'People who need excellent speech understanding in noisy environments with seamless Bluetooth connectivity.',
    priceRange: 'PKR 70,000 - PKR 550,000',
  },
  signia: {
    name: 'Signia', country: 'Germany', logo: '/assets/hearing Aid brands/Signia-logo.svg',
    about: 'German engineering excellence with innovative Own Voice Processing technology. Signia hearing aids combine sleek design with powerful sound processing.',
    models: [
      { name: 'Pure Charge & Go IX', level: 'Premium', best: 'All Types', image: '/assets/Products/Pure Charge&Go IX - Signia.jpg' },
      { name: 'Styletto', level: 'Premium', best: 'Style-Conscious Users', image: '/assets/Products/Styletto - Signia.jpg' },
      { name: 'Silk IX', level: 'CIC', best: 'Discreet Wear', image: '/assets/Products/Skill IX - Signia.jpg' },
    ],
    features: ['Own Voice Processing (OVP)', 'Rechargeable Options', 'Slim Designs', 'Signia App Control', 'Augmented Focus™', 'TeleCare Support'],
    bestFor: 'Users who want natural own-voice perception with slim, stylish hearing aid designs.',
    priceRange: 'PKR 65,000 - PKR 500,000',
  },
  starkey: {
    name: 'Starkey', country: 'USA', logo: '/assets/hearing Aid brands/starkey-logo.svg',
    about: 'American AI technology pioneer. Starkey hearing aids integrate artificial intelligence with advanced health tracking features beyond just hearing.',
    models: [
      { name: 'Evolv AI', level: 'Premium', best: 'Tech-Savvy Users', image: '/assets/Products/Evolv AI- Starkey.jfif' },
      { name: 'Genesis AI', level: 'Latest', best: 'All Types', image: '/assets/Products/Genesis AI - Starkey.jfif' },
    ],
    features: ['Health Tracking', 'Fall Detection', 'AI Sound Adaptation', 'Thrive App', 'Edge Mode™', 'Language Translation'],
    bestFor: 'Tech-savvy users who want AI-powered hearing with health monitoring and smart features.',
    priceRange: 'PKR 75,000 - PKR 580,000',
  },
  resound: {
    name: 'ReSound', country: 'Denmark', logo: '/assets/hearing Aid brands/resound-logo.svg',
    about: 'Smart hearing solutions with excellent sound streaming quality. ReSound pioneered Made for iPhone hearing aids and continues to lead in connectivity.',
    models: [
      { name: 'Omnia', level: 'Premium', best: 'All Types', image: '/assets/Products/Omnia -ReSound.jfif' },
      { name: 'Key', level: 'Essential', best: 'Budget-Conscious', image: '/assets/Products/Key - ReSound.jfif' },
    ],
    features: ['M&RIE Technology', 'All Access Directionality', 'Rechargeable', 'Smart 3D App', 'Excellent Streaming', 'Ultra Focus'],
    bestFor: 'Users who prioritize excellent streaming quality and natural spatial awareness.',
    priceRange: 'PKR 60,000 - PKR 480,000',
  },
  unitron: {
    name: 'Unitron', country: 'Canada', logo: '/assets/hearing Aid brands/image.png',
    about: 'Flexible hearing technology with a patient-focused approach. Unitron offers unique trial programs and adaptable technology levels.',
    models: [
      { name: 'Vivante', level: 'Premium', best: 'All Types', image: '/assets/Products/Vivante - Unitron.jfif' },
      { name: 'Blu', level: 'Mid-Range', best: 'Value Seekers', image: '/assets/Products/Blu - Unitron.jfif' },
    ],
    features: ['FLEX:TRIAL Program', 'AutoFit Technology', 'Rechargeable', 'Remote Plus App', 'Conversation Enhancement', 'Sound Conductor'],
    bestFor: 'Patients who want flexibility to try different technology levels before committing.',
    priceRange: 'PKR 55,000 - PKR 400,000',
  },
  interton: {
    name: 'Interton', country: 'Denmark', logo: '/assets/hearing Aid brands/Interton-logo.png',
    about: 'Reliable hearing solutions delivering essential features at accessible price points. Part of the GN Hearing family alongside ReSound.',
    models: [
      { name: 'Ready', level: 'Essential', best: 'Basic Needs', image: '/assets/Products/Ready - Interton.jfif' },
      { name: 'Move', level: 'Mid-Range', best: 'Active Users', image: '/assets/Products/Move - Interton.jfif' },
    ],
    features: ['Essential Sound Processing', 'Feedback Management', 'Comfortable Fit', 'Battery Efficient', 'Noise Reduction', 'Directional Microphones'],
    bestFor: 'Budget-conscious patients seeking reliable hearing aids with essential features.',
    priceRange: 'PKR 35,000 - PKR 250,000',
  },
  rexton: {
    name: 'Rexton', country: 'Germany', logo: '/assets/hearing Aid brands/REXTON - logo.svg',
    about: 'German quality engineering with advanced speech understanding capabilities. Rexton delivers premium features at competitive prices.',
    models: [
      { name: 'BiCore', level: 'Premium', best: 'All Types', image: '/assets/Products/BiCore - Rexton.jfif' },
      { name: 'Reach', level: 'Mid-Range', best: 'Value Premium', image: '/assets/Products/Reach Rexton.jfif' },
    ],
    features: ['German Engineering', 'Voice Ranger', 'Rechargeable', 'Smart Connect App', 'HD Music Program', 'Speech Enhancement'],
    bestFor: 'Users seeking German-engineered quality with excellent speech clarity at competitive pricing.',
    priceRange: 'PKR 45,000 - PKR 350,000',
  },
}

export default function BrandDetailPage() {
  const { brandSlug } = useParams()
  const brand = brandsData[brandSlug]

  if (!brand) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-dark-900">Brand Not Found</h1>
          <Link to="/hearing-aid-brands" className="btn-primary mt-4">View All Brands</Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>{brand.name} Hearing Aids in Pakistan | The Hearing Matters</title>
        <meta name="description" content={`${brand.name} hearing aids available at The Hearing Matters Pakistan. ${brand.about.slice(0, 120)}`} />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-28 pb-16 md:pt-32 md:pb-28 mesh-gradient overflow-hidden">
        <div className="container-custom relative z-10">
          <Link to="/hearing-aid-brands" className="inline-flex items-center gap-2 text-dark-400 hover:text-primary-600 text-sm font-medium mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to All Brands
          </Link>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-4 h-4 text-dark-400" />
                <span className="text-dark-400 text-sm">{brand.country}</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-dark-950 leading-tight">
                <span className="gradient-text">{brand.name}</span> Hearing Aids
              </h1>
              <p className="text-lg text-dark-500 mt-6 leading-relaxed">{brand.about}</p>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link to="/contact" className="btn-primary">Book Consultation <ArrowRight className="w-4 h-4" /></Link>
                <button className="btn-secondary">
                  <Download className="w-4 h-4" /> Download Brochure
                </button>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
              <div className="aspect-square rounded-3xl bg-gray-50 border border-gray-100 flex items-center justify-center p-12">
                <img 
                  src={brand.logo} 
                  alt={`${brand.name} logo`} 
                  className="max-w-full max-h-full object-contain"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Models */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-dark-950 mb-10">
            Top <span className="gradient-text">Models</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {brand.models.map((model, i) => (
              <motion.div
                key={model.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-gray-100 hover:border-primary-200 hover:shadow-lg transition-all overflow-hidden"
              >
                <div className="h-48 bg-white flex items-center justify-center p-4">
                  <img 
                    src={model.image} 
                    alt={model.name} 
                    className="max-h-full max-w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-bold text-xl text-dark-900">{model.name}</h3>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium">{model.level}</span>
                    <span className="px-3 py-1 bg-gray-100 text-dark-500 rounded-full text-xs font-medium">{model.best}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-dark-950">
                Key <span className="gradient-text">Features</span>
              </h2>
              <p className="text-dark-500 mt-4 text-lg">{brand.bestFor}</p>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {brand.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3 p-3 rounded-xl bg-white border border-gray-100">
                    <CheckCircle2 className="w-5 h-5 text-primary-600 shrink-0" />
                    <span className="text-dark-700 font-medium text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-8">
              <h3 className="font-heading font-bold text-xl text-dark-900 mb-4">Price Guidance</h3>
              <p className="text-3xl font-extrabold gradient-text mb-2">{brand.priceRange}</p>
              <p className="text-dark-400 text-sm mb-6">
                Price varies by model and technology level. Contact us for exact pricing and financing options.
              </p>
              <Link to="/contact" className="btn-primary w-full justify-center">
                Get Exact Quote <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-dark-950 text-white text-center">
        <div className="container-custom max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading">
            Interested in <span className="text-primary-400">{brand.name}</span>?
          </h2>
          <p className="text-white/50 mt-4 text-lg">
            Book a free consultation to try {brand.name} hearing aids and find the perfect model for your hearing needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link to="/contact" className="btn-primary">Book Free Trial <ArrowRight className="w-4 h-4" /></Link>
            <Link to="/hearing-aid-comparison" className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 border border-white/30 text-white font-semibold rounded-full hover:bg-white/20 transition-all">Compare Brands</Link>
          </div>
        </div>
      </section>
    </>
  )
}
