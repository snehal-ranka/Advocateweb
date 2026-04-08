import { motion } from 'framer-motion'
import Container from '@components/ui/Container'
import SectionHeader from '@components/ui/SectionHeader'
import Button from '@components/ui/Button'
import { PRACTICE_AREAS } from '@utils/constants'
import { Link } from 'react-router-dom'
import { CheckCircle } from 'lucide-react'

export default function PracticeAreas() {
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
              Our Expertise
            </p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6">
              Practice Areas
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Comprehensive legal services across multiple domains backed by extensive experience and proven expertise
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Practice Areas Grid */}
      <section className="py-20 md:py-32 bg-white dark:bg-slate-950">
        <Container>
          {PRACTICE_AREAS.map((area, index) => {
            const Icon = area.icon
            const isEven = index % 2 === 0

            return (
              <div key={area.id} className={`mb-20 last:mb-0 ${!isEven ? 'md:ml-auto md:text-right' : ''}`}>
                <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${isEven ? '' : 'md:flex-row-reverse'}`}>
                  {/* Image */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className={isEven ? '' : 'md:order-2'}
                  >
                    <div className="bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl overflow-hidden aspect-square">
                      <img
                        src={`https://images.unsplash.com/photo-${
                          index === 0 ? '1611442391220-15f4e6bef3e7' :
                          index === 1 ? '1507003211169-0a1dd7228f2d' :
                          index === 2 ? '1537529482612-a8ae1f5e7c9a' :
                          index === 3 ? '1552664730-d307ca884978' :
                          '1454165804606-c3d57bc86b40'
                        }?w=500&h=500&fit=crop`}
                        alt={area.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </motion.div>

                  {/* Content */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className={isEven ? '' : 'md:order-1'}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex items-center justify-center w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg">
                        <Icon className="text-primary-600 dark:text-primary-400" size={24} />
                      </div>
                      <span className="text-primary-600 dark:text-primary-400 font-semibold uppercase text-sm tracking-wider">
                        {area.id}
                      </span>
                    </div>

                    <h2 className="font-serif text-4xl font-bold text-slate-900 dark:text-white mb-4">
                      {area.title}
                    </h2>

                    <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                      {area.description}
                    </p>

                    <div className="mb-8">
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-4">
                        Services Include:
                      </h3>
                      <ul className="space-y-3">
                        {area.details.map((detail, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <CheckCircle className="text-primary-500 mt-1 flex-shrink-0" size={20} />
                            <span className="text-slate-700 dark:text-slate-300">
                              {detail}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link to="/contact">
                      <Button>Get Expert Advice</Button>
                    </Link>
                  </motion.div>
                </div>
              </div>
            )
          })}
        </Container>
      </section>

      {/* Why Choose Us For This Area */}
      <section className="py-20 md:py-32 bg-slate-50 dark:bg-slate-900">
        <Container>
          <SectionHeader
            title="Why Choose Our Expertise"
            subtitle="Our Advantage"
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Deep Expertise',
                description: 'Years of specialized experience in each practice area with proven track record of success',
              },
              {
                title: 'Strategic Approach',
                description: 'Customized strategies tailored to your specific legal needs and objectives',
              },
              {
                title: 'Client-Centric Service',
                description: 'Dedicated support and regular communication to keep you informed every step',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg"
              >
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-primary-600 dark:text-primary-400 font-bold text-lg">
                    {index + 1}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-navy-900 to-slate-900 text-white">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              Need Legal Assistance?
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Contact us today to discuss your legal needs and find the right solution for your situation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/appointments">
                <Button size="lg" className="w-full sm:w-auto">
                  Schedule Consultation
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg" className="w-full sm:w-auto text-white border-white hover:border-primary-400">
                  Send Message
                </Button>
              </Link>
            </div>
          </motion.div>
        </Container>
      </section>
    </div>
  )
}
