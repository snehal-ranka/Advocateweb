import { ArrowRight, MessageSquare, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Button from '@components/ui/Button'
import Container from '@components/ui/Container'
import Card from '@components/ui/Card'
import SectionHeader from '@components/ui/SectionHeader'
import { ADVOCATE_INFO, PRACTICE_AREAS, TESTIMONIALS, WHY_CHOOSE_US } from '@utils/constants'

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen pt-20 pb-32 bg-gradient-to-br from-navy-950 via-slate-900 to-slate-950 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-10 w-96 h-96 bg-primary-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-navy-500 rounded-full blur-3xl"></div>
        </div>

        <Container className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center min-h-screen">
            {/* Left Side - Text */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-white"
            >
              <p className="text-primary-400 text-sm font-semibold uppercase tracking-wider mb-4">
                Welcome to Your Legal Solution
              </p>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Expert Legal Guidance for Your <span className="text-gradient">Peace of Mind</span>
              </h1>
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                {ADVOCATE_INFO.experience} of experience providing strategic legal solutions across criminal, civil, family, corporate, and property law.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link to="/appointments">
                  <Button size="lg" className="w-full sm:w-auto">
                    <MessageSquare size={20} />
                    Book Consultation
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto text-white border-white hover:border-primary-400">
                    Get in Touch
                  </Button>
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white bg-opacity-10 backdrop-blur-sm p-4 rounded-lg border border-white border-opacity-20">
                  <p className="text-2xl font-bold text-primary-400">500+</p>
                  <p className="text-sm text-slate-300">Cases Handled</p>
                </div>
                <div className="bg-white bg-opacity-10 backdrop-blur-sm p-4 rounded-lg border border-white border-opacity-20">
                  <p className="text-2xl font-bold text-primary-400">95%</p>
                  <p className="text-sm text-slate-300">Success Rate</p>
                </div>
                <div className="bg-white bg-opacity-10 backdrop-blur-sm p-4 rounded-lg border border-white border-opacity-20">
                  <p className="text-2xl font-bold text-primary-400">2K+</p>
                  <p className="text-sm text-slate-300">Happy Clients</p>
                </div>
              </div>
            </motion.div>

            {/* Right Side - Image Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl overflow-hidden aspect-square max-w-full">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop"
                  alt="Advocate Rajesh Kumar"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full bg-primary-500 rounded-2xl opacity-20 blur-xl"></div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Practice Areas */}
      <section className="py-20 md:py-32 bg-slate-50 dark:bg-slate-900">
        <Container>
          <SectionHeader
            subtitle="Our Expertise"
            title="Areas of Practice"
            description="Comprehensive legal services across multiple domains"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {PRACTICE_AREAS.map((area, index) => {
              const Icon = area.icon
              return (
                <Card key={area.id} delay={index * 0.1} hover className="p-6">
                  <div className="flex items-center justify-center w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg mb-4">
                    <Icon className="text-primary-600 dark:text-primary-400" size={24} />
                  </div>
                  <h3 className="font-serif text-xl font-bold mb-2">{area.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
                    {area.description}
                  </p>
                  <ul className="space-y-2">
                    {area.details.slice(0, 2).map((detail, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <CheckCircle size={16} className="text-primary-500 mt-0.5 flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                  <Link to="/practice-areas" className="inline-block mt-4 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm font-medium">
                    Learn More →
                  </Link>
                </Card>
              )
            })}
          </div>
        </Container>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-32 bg-white dark:bg-slate-950">
        <Container>
          <SectionHeader
            subtitle="Commitment to Excellence"
            title="Why Choose Us"
            description="Dedicated to providing the highest standard of legal services"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {WHY_CHOOSE_US.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group p-8 border-2 border-transparent hover:border-primary-500 dark:hover:border-primary-400 rounded-xl transition-all duration-300 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary-100 dark:bg-primary-900 group-hover:bg-primary-500 transition-colors duration-300 mb-4">
                    <Icon className="text-primary-600 dark:text-primary-400 group-hover:text-white transition-colors duration-300" size={32} />
                  </div>
                  <h3 className="font-serif text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400">{item.description}</p>
                </motion.div>
              )
            })}
          </div>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-32 bg-slate-50 dark:bg-slate-900">
        <Container>
          <SectionHeader
            subtitle="Client Feedback"
            title="Testimonials"
            description="What our satisfied clients have to say"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.slice(0, 4).map((testimonial, index) => (
              <Card key={testimonial.id} delay={index * 0.1} className="p-8">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed italic">
                  "{testimonial.message}"
                </p>
                <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
                  <p className="font-semibold text-slate-900 dark:text-white">{testimonial.name}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{testimonial.title}</p>
                  <p className="text-sm text-primary-600 dark:text-primary-400">{testimonial.company}</p>
                </div>
              </Card>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/blog">
              <Button variant="secondary" size="lg">
                View All Testimonials
                <ArrowRight size={20} />
              </Button>
            </Link>
          </motion.div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-navy-900 to-slate-900 text-white">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Schedule your consultation today and let's discuss your legal needs. Our expert team is ready to help.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:+917350000000" className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-navy-900 rounded-lg font-semibold hover:bg-slate-100 transition-colors duration-300">
                  <MessageSquare size={20} />
                  Call Now
                </a>
                <Link to="/appointments">
                  <Button size="lg" className="w-full sm:w-auto">
                    Book Appointment
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-8 border border-white border-opacity-20"
            >
              <h3 className="font-serif text-2xl font-bold mb-6">Quick Contact</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-slate-300 text-sm mb-1">Phone</p>
                  <a href="tel:+917350000000" className="text-white hover:text-primary-400 transition-colors duration-300">
                    {ADVOCATE_INFO.phone}
                  </a>
                </div>
                <div>
                  <p className="text-slate-300 text-sm mb-1">Email</p>
                  <a href={`mailto:${ADVOCATE_INFO.email}`} className="text-white hover:text-primary-400 transition-colors duration-300">
                    {ADVOCATE_INFO.email}
                  </a>
                </div>
                <div>
                  <p className="text-slate-300 text-sm mb-1">Office</p>
                  <p className="text-white">{ADVOCATE_INFO.address}</p>
                </div>
                <div>
                  <p className="text-slate-300 text-sm mb-1">Office Hours</p>
                  <p className="text-white">Mon - Fri: 9:00 AM - 6:00 PM</p>
                  <p className="text-white">Sat: 10:00 AM - 3:00 PM</p>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    </div>
  )
}
