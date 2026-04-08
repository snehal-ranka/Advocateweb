import { motion } from 'framer-motion'
import { formatDistanceToNow } from 'date-fns'
import Container from '@components/ui/Container'
import Card from '@components/ui/Card'
import { BLOG_POSTS } from '@utils/constants'
import { Calendar, Clock, Tag, ArrowRight } from 'lucide-react'

export default function Blog() {
  const getDateFormatted = (dateString: string) => {
    try {
      const date = new Date(dateString)
      return formatDistanceToNow(date, { addSuffix: true })
    } catch {
      return dateString
    }
  }

  const categories = Array.from(new Set(BLOG_POSTS.map(post => post.category)))

  return (
    <div>
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-b from-slate-50 dark:from-slate-900 to-white dark:to-slate-950">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <p className="text-primary-600 dark:text-primary-400 text-sm font-semibold uppercase tracking-wider mb-4">
              Legal Insights
            </p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6">
              Blog & Articles
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Expert insights, legal updates, and case studies to help you stay informed
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Featured Post */}
      <section className="py-20 md:py-32 bg-white dark:bg-slate-950">
        <Container>
          {BLOG_POSTS.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <Card hover={false} className="overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  {/* Image */}
                  <div className="h-64 md:h-full overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop"
                      alt={BLOG_POSTS[0].title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Content */}
                  <div className="p-8 md:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="inline-flex items-center gap-2 px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-sm font-semibold rounded-full">
                        <Tag size={14} />
                        Featured
                      </span>
                      <span className="text-primary-600 dark:text-primary-400 text-sm font-semibold">
                        {BLOG_POSTS[0].category}
                      </span>
                    </div>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                      {BLOG_POSTS[0].title}
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 text-lg mb-6">
                      {BLOG_POSTS[0].excerpt}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-slate-600 dark:text-slate-400 text-sm mb-6">
                      <span className="flex items-center gap-1">
                        <Calendar size={16} />
                        {getDateFormatted(BLOG_POSTS[0].date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={16} />
                        {BLOG_POSTS[0].readTime}
                      </span>
                    </div>
                    <a href="#" className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold">
                      Read Full Article
                      <ArrowRight size={18} />
                    </a>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </Container>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <Container>
          <div className="flex flex-wrap gap-3">
            <button className="px-6 py-2 bg-primary-500 text-white rounded-full font-semibold hover:bg-primary-600 transition-colors duration-300">
              All Posts
            </button>
            {categories.map((category, index) => (
              <button
                key={index}
                className="px-6 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-300"
              >
                {category}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* Blog Grid */}
      <section className="py-20 md:py-32 bg-white dark:bg-slate-950">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.slice(1).map((post, index) => (
              <Card key={post.id} delay={index * 0.1} hover className="overflow-hidden flex flex-col">
                {/* Image */}
                <div className="h-48 overflow-hidden">
                  <img
                    src={`https://images.unsplash.com/photo-${
                      index === 0 ? '1454165804606-c3d57bc86b40' :
                      index === 1 ? '1507003211169-0a1dd7228f2d' :
                      index === 2 ? '1611442391220-15f4e6bef3e7' :
                      '1552664730-d307ca884978'
                    }?w=400&h=300&fit=crop`}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-xs font-semibold rounded-full">
                      {post.category}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white mb-3 flex-1">
                    {post.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400 text-sm mb-4 border-t border-slate-200 dark:border-slate-700 pt-4">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {getDateFormatted(post.date)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {post.readTime}
                    </span>
                  </div>

                  <a href="#" className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold text-sm">
                    Read More
                    <ArrowRight size={16} />
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-navy-900 to-slate-900 text-white">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Stay Updated
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Subscribe to our newsletter for latest legal updates, tips, and insights delivered to your inbox.
            </p>

            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
              <button
                type="submit"
                className="px-8 py-3 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition-colors duration-300"
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </Container>
      </section>
    </div>
  )
}
