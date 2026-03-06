import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import {
  ArrowRight, Sparkles, BarChart3, Filter, Check, X,
  ChevronDown, Search
} from 'lucide-react'

const hearingAids = [
  { brand: 'Oticon', model: 'Real', tech: 'Premium', rechargeable: true, bluetooth: true, bestFor: 'All Types', warranty: '2 Years', price: 'PKR 350,000 - 600,000' },
  { brand: 'Oticon', model: 'Xceed', tech: 'Premium', rechargeable: true, bluetooth: true, bestFor: 'Severe-Profound', warranty: '2 Years', price: 'PKR 300,000 - 500,000' },
  { brand: 'Oticon', model: 'Play PX', tech: 'Premium', rechargeable: true, bluetooth: true, bestFor: 'Children', warranty: '2 Years', price: 'PKR 250,000 - 450,000' },
  { brand: 'Phonak', model: 'Audeo Lumity', tech: 'Premium', rechargeable: true, bluetooth: true, bestFor: 'Mild-Severe', warranty: '2 Years', price: 'PKR 300,000 - 550,000' },
  { brand: 'Phonak', model: 'Naida Paradise', tech: 'Premium', rechargeable: true, bluetooth: true, bestFor: 'Severe-Profound', warranty: '2 Years', price: 'PKR 280,000 - 500,000' },
  { brand: 'Phonak', model: 'Sky', tech: 'Premium', rechargeable: true, bluetooth: true, bestFor: 'Children', warranty: '2 Years', price: 'PKR 250,000 - 400,000' },
  { brand: 'Signia', model: 'Pure Charge & Go', tech: 'Premium', rechargeable: true, bluetooth: true, bestFor: 'All Types', warranty: '2 Years', price: 'PKR 280,000 - 500,000' },
  { brand: 'Signia', model: 'Styletto', tech: 'Premium', rechargeable: true, bluetooth: true, bestFor: 'Style-Conscious', warranty: '2 Years', price: 'PKR 300,000 - 480,000' },
  { brand: 'Signia', model: 'Silk X', tech: 'Mid', rechargeable: false, bluetooth: false, bestFor: 'Discreet Wear', warranty: '1 Year', price: 'PKR 150,000 - 300,000' },
  { brand: 'Starkey', model: 'Genesis AI', tech: 'Premium', rechargeable: true, bluetooth: true, bestFor: 'Tech-Savvy', warranty: '2 Years', price: 'PKR 350,000 - 580,000' },
  { brand: 'Starkey', model: 'Evolv AI', tech: 'Premium', rechargeable: true, bluetooth: true, bestFor: 'All Types', warranty: '2 Years', price: 'PKR 280,000 - 500,000' },
  { brand: 'ReSound', model: 'Omnia', tech: 'Premium', rechargeable: true, bluetooth: true, bestFor: 'All Types', warranty: '2 Years', price: 'PKR 250,000 - 480,000' },
  { brand: 'ReSound', model: 'Key', tech: 'Essential', rechargeable: false, bluetooth: true, bestFor: 'Budget', warranty: '1 Year', price: 'PKR 60,000 - 150,000' },
  { brand: 'Unitron', model: 'Vivante', tech: 'Premium', rechargeable: true, bluetooth: true, bestFor: 'All Types', warranty: '2 Years', price: 'PKR 200,000 - 400,000' },
  { brand: 'Interton', model: 'Ready', tech: 'Essential', rechargeable: false, bluetooth: false, bestFor: 'Basic Needs', warranty: '1 Year', price: 'PKR 35,000 - 120,000' },
  { brand: 'Rexton', model: 'BiCore', tech: 'Premium', rechargeable: true, bluetooth: true, bestFor: 'All Types', warranty: '2 Years', price: 'PKR 180,000 - 350,000' },
]

const allBrands = [...new Set(hearingAids.map(h => h.brand))]
const allTech = [...new Set(hearingAids.map(h => h.tech))]

export default function ComparisonPage() {
  const [brandFilter, setBrandFilter] = useState('All')
  const [techFilter, setTechFilter] = useState('All')
  const [rechargeableFilter, setRechargeableFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = hearingAids.filter(h => {
    if (brandFilter !== 'All' && h.brand !== brandFilter) return false
    if (techFilter !== 'All' && h.tech !== techFilter) return false
    if (rechargeableFilter === 'Yes' && !h.rechargeable) return false
    if (rechargeableFilter === 'No' && h.rechargeable) return false
    if (searchQuery && !h.brand.toLowerCase().includes(searchQuery.toLowerCase()) && !h.model.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  return (
    <>
      <Helmet>
        <title>Hearing Aid Comparison | The Hearing Matters - Compare Brands & Models</title>
        <meta name="description" content="Compare hearing aid brands and models side by side. Filter by brand, technology, price, and features at The Hearing Matters Pakistan." />
      </Helmet>

      <section className="relative pt-28 pb-16 md:pt-32 md:pb-28 mesh-gradient overflow-hidden">
        <div className="container-custom relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100/60 rounded-full text-primary-700 text-sm font-semibold mb-6">
              <BarChart3 className="w-4 h-4" /> Compare
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-dark-950 leading-tight">
              Hearing Aid <span className="gradient-text">Comparison</span>
            </h1>
            <p className="text-lg text-dark-500 mt-6 leading-relaxed">
              Compare hearing aids from all major brands side by side. Use filters to find the perfect match for your needs and budget.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          {/* Filters */}
          <div className="bg-gray-50 rounded-2xl p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-5 h-5 text-primary-600" />
              <h3 className="font-heading font-bold text-dark-900">Filter Results</h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-300" />
                <input
                  type="text"
                  placeholder="Search brand or model..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
                />
              </div>

              {/* Brand filter */}
              <select
                value={brandFilter}
                onChange={(e) => setBrandFilter(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-dark-700 focus:outline-none focus:border-primary-400 bg-white"
              >
                <option value="All">All Brands</option>
                {allBrands.map(b => <option key={b} value={b}>{b}</option>)}
              </select>

              {/* Tech filter */}
              <select
                value={techFilter}
                onChange={(e) => setTechFilter(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-dark-700 focus:outline-none focus:border-primary-400 bg-white"
              >
                <option value="All">All Technology Levels</option>
                {allTech.map(t => <option key={t} value={t}>{t}</option>)}
              </select>

              {/* Rechargeable filter */}
              <select
                value={rechargeableFilter}
                onChange={(e) => setRechargeableFilter(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-dark-700 focus:outline-none focus:border-primary-400 bg-white"
              >
                <option value="All">Rechargeable: Any</option>
                <option value="Yes">Rechargeable: Yes</option>
                <option value="No">Rechargeable: No</option>
              </select>
            </div>
          </div>

          {/* Results count */}
          <p className="text-dark-400 text-sm mb-4">Showing {filtered.length} of {hearingAids.length} hearing aids</p>

          {/* Table */}
          <div className="overflow-x-auto rounded-2xl border border-gray-100">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-5 py-4 font-heading font-bold text-dark-700">Brand</th>
                  <th className="text-left px-5 py-4 font-heading font-bold text-dark-700">Model</th>
                  <th className="text-left px-5 py-4 font-heading font-bold text-dark-700">Tech Level</th>
                  <th className="text-center px-5 py-4 font-heading font-bold text-dark-700">Rechargeable</th>
                  <th className="text-center px-5 py-4 font-heading font-bold text-dark-700">Bluetooth</th>
                  <th className="text-left px-5 py-4 font-heading font-bold text-dark-700">Best For</th>
                  <th className="text-left px-5 py-4 font-heading font-bold text-dark-700">Warranty</th>
                  <th className="text-left px-5 py-4 font-heading font-bold text-dark-700">Est. Price</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item, i) => (
                  <motion.tr
                    key={`${item.brand}-${item.model}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-b border-gray-50 hover:bg-primary-50/30 transition-colors"
                  >
                    <td className="px-5 py-4 font-semibold text-dark-900">
                      <Link to={`/hearing-aid-brands/${item.brand.toLowerCase()}`} className="hover:text-primary-600 transition-colors">
                        {item.brand}
                      </Link>
                    </td>
                    <td className="px-5 py-4 text-dark-700">{item.model}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                        item.tech === 'Premium' ? 'bg-primary-50 text-primary-700' :
                        item.tech === 'Mid' ? 'bg-blue-50 text-blue-700' :
                        'bg-gray-100 text-dark-500'
                      }`}>
                        {item.tech}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-center">
                      {item.rechargeable ? <Check className="w-5 h-5 text-green-600 mx-auto" /> : <X className="w-5 h-5 text-red-400 mx-auto" />}
                    </td>
                    <td className="px-5 py-4 text-center">
                      {item.bluetooth ? <Check className="w-5 h-5 text-green-600 mx-auto" /> : <X className="w-5 h-5 text-red-400 mx-auto" />}
                    </td>
                    <td className="px-5 py-4 text-dark-500">{item.bestFor}</td>
                    <td className="px-5 py-4 text-dark-500">{item.warranty}</td>
                    <td className="px-5 py-4 text-dark-700 font-medium text-xs">{item.price}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-dark-400 text-lg">No hearing aids match your filters.</p>
              <button onClick={() => { setBrandFilter('All'); setTechFilter('All'); setRechargeableFilter('All'); setSearchQuery('') }} className="btn-secondary mt-4">
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="section-padding bg-dark-950 text-white text-center">
        <div className="container-custom max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading">
            Need Help <span className="text-primary-400">Choosing?</span>
          </h2>
          <p className="text-white/50 mt-4 text-lg">
            Our audiologists will help you find the perfect hearing aid based on your hearing profile, lifestyle, and budget.
          </p>
          <Link to="/contact" className="btn-primary mt-8">Get Expert Recommendation <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </section>
    </>
  )
}
