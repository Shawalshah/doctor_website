import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { BookOpen, Clock, ChevronRight } from 'lucide-react'
import { blogPosts, blogCategories } from '../data/blogPosts'

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? blogPosts
    : blogPosts.filter(p => p.category === activeCategory)

  return (
    <>
      <Helmet>
        <title>Blog | The Hearing Matters - Hearing Health Articles & Guides</title>
        <meta name="description" content="Expert articles on hearing health, hearing aids, pediatric audiology, and diagnostic testing from The Hearing Matters Pakistan." />
      </Helmet>

      <section className="relative pt-28 pb-16 md:pt-32 md:pb-28 mesh-gradient overflow-hidden">
        <div className="container-custom relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100/60 rounded-full text-primary-700 text-sm font-semibold mb-6">
              <BookOpen className="w-4 h-4" /> Our Blog
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-dark-950 leading-tight">
              Hearing Health <span className="gradient-text">Articles & Guides</span>
            </h1>
            <p className="text-lg text-dark-500 mt-6 leading-relaxed">
              Expert insights on hearing health, the latest hearing aid technology, and tips for better hearing.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {blogCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/25'
                    : 'bg-gray-100 text-dark-500 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Blog Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group rounded-2xl border border-gray-100 bg-white hover:border-primary-200 hover:shadow-xl transition-all overflow-hidden"
              >
                <Link to={`/blog/${post.slug}`} className="block">
                  {/* Thumbnail placeholder */}
                  <div className="h-48 bg-gradient-to-br from-primary-50 to-accent-50 flex items-center justify-center">
                    <BookOpen className="w-12 h-12 text-primary-300" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1 text-dark-400 text-xs">
                        <Clock className="w-3 h-3" /> {post.readTime}
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-lg text-dark-900 group-hover:text-primary-700 transition-colors leading-snug mb-2">
                      {post.title}
                    </h3>
                    <p className="text-dark-400 text-sm leading-relaxed mb-4">{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-dark-300 text-xs">{post.date}</span>
                      <span className="inline-flex items-center gap-1 text-primary-600 text-sm font-medium group-hover:gap-2 transition-all">
                        Read More <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section-padding gradient-bg">
        <div className="container-custom max-w-2xl text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-dark-950">
            Stay <span className="gradient-text">Updated</span>
          </h2>
          <p className="text-dark-500 mt-4 text-lg">
            Get the latest hearing health tips and articles delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-8 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-5 py-3.5 rounded-full border border-gray-200 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
            />
            <button className="btn-primary whitespace-nowrap">Subscribe</button>
          </div>
        </div>
      </section>
    </>
  )
}
