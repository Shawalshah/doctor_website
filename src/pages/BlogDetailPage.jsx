import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Clock, User, BookOpen, ChevronDown, ChevronUp, ExternalLink, MessageCircle } from 'lucide-react'
import { blogPosts } from '../data/blogPosts'

export default function BlogDetailPage() {
  const { blogSlug } = useParams()
  const post = blogPosts.find((item) => item.slug === blogSlug)
  const [openFaq, setOpenFaq] = useState(null)

  if (!post) {
    return (
      <section className="min-h-[65vh] flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold font-heading text-dark-900">Article Not Found</h1>
          <p className="text-dark-500 mt-3">The blog you are looking for does not exist.</p>
          <Link to="/blog" className="btn-primary mt-6 inline-flex">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
        </div>
      </section>
    )
  }

  const relatedPosts = blogPosts.filter((item) => item.slug !== post.slug && item.category === post.category).slice(0, 3)
  const otherPosts = relatedPosts.length < 3 
    ? [...relatedPosts, ...blogPosts.filter((item) => item.slug !== post.slug && item.category !== post.category).slice(0, 3 - relatedPosts.length)]
    : relatedPosts

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  return (
    <>
      <Helmet>
        <title>{post.title} | The Hearing Matters Blog</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      {/* Hero Section with H1 */}
      <section className="relative pt-28 pb-14 md:pt-32 md:pb-20 mesh-gradient overflow-hidden">
        <div className="container-custom max-w-4xl relative z-10">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-dark-500 hover:text-primary-600 text-sm font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100/70 text-primary-700 text-sm font-semibold">
              <BookOpen className="w-4 h-4" /> {post.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-dark-950 leading-tight mt-5">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 mt-5 text-sm text-dark-500">
              <span className="inline-flex items-center gap-1.5">
                <User className="w-4 h-4" /> {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4" /> {post.readTime}
              </span>
              <span>{post.date}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Article Content with H2/H3 Structure */}
      <section className="bg-white pb-16 md:pb-24">
        <div className="container-custom max-w-4xl">
          <article className="bg-white border border-gray-100 rounded-3xl p-6 md:p-10 shadow-sm -mt-8 md:-mt-12 relative z-20">
            {/* Excerpt/Introduction */}
            <p className="text-dark-600 text-lg leading-relaxed font-medium">{post.excerpt}</p>
            
            {/* Article Sections with H2/H3 */}
            {post.sections && post.sections.map((section, idx) => (
              <div key={idx} className="mt-10">
                <h2 className="text-2xl md:text-3xl font-bold font-heading text-dark-900 mb-4">
                  {section.heading}
                </h2>
                <p className="text-dark-500 leading-relaxed text-[1.05rem]">
                  {section.content}
                </p>
                
                {/* H3 Subsections */}
                {section.subSections && section.subSections.map((sub, subIdx) => (
                  <div key={subIdx} className="mt-6 pl-4 border-l-4 border-primary-200">
                    <h3 className="text-lg md:text-xl font-semibold font-heading text-dark-800 mb-2">
                      {sub.heading}
                    </h3>
                    <p className="text-dark-500 leading-relaxed">
                      {sub.content}
                    </p>
                  </div>
                ))}
              </div>
            ))}

            {/* Internal Links Section */}
            {post.internalLinks && post.internalLinks.length > 0 && (
              <div className="mt-10 p-6 bg-primary-50 rounded-2xl border border-primary-100">
                <h3 className="text-lg font-bold font-heading text-dark-900 mb-4 flex items-center gap-2">
                  <ExternalLink className="w-5 h-5 text-primary-600" />
                  Related Resources
                </h3>
                <div className="flex flex-wrap gap-3">
                  {post.internalLinks.map((link, idx) => (
                    <Link
                      key={idx}
                      to={link.url}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-primary-700 font-medium text-sm border border-primary-200 hover:bg-primary-100 hover:border-primary-300 transition-all"
                    >
                      {link.text}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* FAQ Section */}
          {post.faq && post.faq.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl md:text-3xl font-extrabold font-heading text-dark-900 mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {post.faq.map((item, idx) => (
                  <div
                    key={idx}
                    className="border border-gray-200 rounded-xl overflow-hidden bg-white"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                    >
                      <span className="font-semibold text-dark-900 pr-4">{item.question}</span>
                      {openFaq === idx ? (
                        <ChevronUp className="w-5 h-5 text-primary-600 shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-dark-400 shrink-0" />
                      )}
                    </button>
                    {openFaq === idx && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="px-5 pb-5"
                      >
                        <p className="text-dark-500 leading-relaxed">{item.answer}</p>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Call to Action Section */}
          {post.cta && (
            <div className="mt-12 p-8 md:p-10 bg-gradient-to-br from-primary-600 to-primary-700 rounded-3xl text-white text-center">
              <h2 className="text-2xl md:text-3xl font-extrabold font-heading mb-3">
                {post.cta.title}
              </h2>
              <p className="text-primary-100 text-lg mb-6 max-w-xl mx-auto">
                {post.cta.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to={post.cta.buttonUrl}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-700 font-bold rounded-full hover:bg-primary-50 transition-all shadow-lg"
                >
                  {post.cta.buttonText}
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="https://wa.me/923001234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-500 text-white font-bold rounded-full hover:bg-green-600 transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Us
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Articles */}
      <section className="bg-gray-50 py-14 md:py-20 border-t border-gray-100">
        <div className="container-custom">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h2 className="text-2xl md:text-3xl font-extrabold font-heading text-dark-900">Related Articles</h2>
            <Link to="/blog" className="text-primary-600 font-semibold text-sm hover:text-primary-700 transition-colors">
              View All
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {otherPosts.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="group rounded-2xl border border-gray-100 bg-white p-5 hover:border-primary-200 hover:shadow-lg transition-all"
              >
                <span className="text-xs font-semibold text-primary-700 bg-primary-50 px-3 py-1 rounded-full">
                  {item.category}
                </span>
                <h3 className="mt-4 font-bold font-heading text-dark-900 group-hover:text-primary-700 transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-dark-500 text-sm mt-3 leading-relaxed line-clamp-2">{item.excerpt}</p>
                <span className="inline-flex items-center gap-1 mt-4 text-primary-600 text-sm font-semibold">
                  Read Article <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-white py-8 border-t border-gray-100">
        <div className="container-custom max-w-4xl">
          <p className="text-dark-400 text-sm text-center">
            <strong>Disclaimer:</strong> This article is for informational purposes only and does not constitute medical advice. 
            Please consult a qualified audiologist or healthcare professional for personalized recommendations.
          </p>
        </div>
      </section>
    </>
  )
}
