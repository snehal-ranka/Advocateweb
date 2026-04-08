import { motion } from 'framer-motion'
import { CheckCircle, ArrowRight } from 'lucide-react'
import Container from '@components/ui/Container'
import Card from '@components/ui/Card'
import SectionHeader from '@components/ui/SectionHeader'
import Button from '@components/ui/Button'
import { SERVICES } from '@utils/constants'
import { Link } from 'react-router-dom'

export default function Services() {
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
              What We Offer
            </p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6">
              Our Services
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Complete range of legal services designed to meet all your legal needs
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-32 bg-white dark:bg-slate-950">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <Card key={service.id} delay={index * 0.1} hover className="p-8 flex flex-col">
                <div className="w-14 h-14 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mb-6">
                  <div className="w-8 h-8 border-2 border-primary-500 rounded flex items-center justify-center">
                    <CheckCircle className="text-primary-600 dark:text-primary-400" size={20} />
                  </div>
                </div>

                <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white mb-3">
                  {service.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-400 mb-6 flex-1">
                  {service.description}
                </p>

                <div className="border-t border-slate-200 dark:border-slate-700 pt-6 mb-6">
                  <p className="text-primary-600 dark:text-primary-400 font-semibold text-lg">
                    {service.price}
                  </p>
                </div>

                <Link to="/appointments">
                  <Button variant="outline" className="w-full justify-center">
                    Learn More
                    <ArrowRight size={18} />
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-32 bg-slate-50 dark:bg-slate-900">
        <Container>
          <SectionHeader
            title="Our Process"
            subtitle="How We Work"
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: 1,
                title: 'Initial Consultation',
                description: 'We listen to your concerns and understand your legal needs thoroughly',
              },
              {
                step: 2,
                title: 'Case Analysis',
                description: 'Detailed analysis of your situation and evaluation of available options',
              },
              {
                step: 3,
                title: 'Strategy Development',
                description: 'Creating a customized legal strategy tailored to your specific goals',
              },
              {
                step: 4,
                title: 'Implementation & Support',
                description: 'Execution of strategy with continuous communication and support',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Connector line */}
                {index < 3 && (
                  <div className="hidden md:block absolute top-12 right-0 transform translate-x-1/2 w-8 h-0.5 bg-primary-300 dark:bg-primary-700"></div>
                )}

                <div className="bg-white dark:bg-slate-800 p-8 rounded-xl">
                  <div className="flex items-center justify-center w-12 h-12 bg-primary-500 text-white rounded-full font-bold mb-4 mx-auto">
                    {item.step}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white mb-3 text-center">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-center">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Pricing Note */}
      <section className="py-16 md:py-20 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-primary-500">
        <Container>
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <CheckCircle className="text-primary-600 dark:text-primary-400 mt-1" size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                Flexible Pricing & Transparent Billing
              </h3>
              <p className="text-slate-700 dark:text-slate-300">
                We offer flexible pricing options based on your specific needs. All our services include transparent billing with no hidden charges. Contact us for a custom quote tailored to your case.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Additional Services */}
      <section className="py-20 md:py-32 bg-white dark:bg-slate-950">
        <Container>
          <SectionHeader
            title="Additional Services"
            subtitle="Beyond Standard Offerings"
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: 'Document Preparation',
                items: ['Agreements', 'Contracts', 'Petitions', 'Affidavits'],
              },
              {
                title: 'Dispute Resolution',
                items: ['Mediation', 'Arbitration', 'Negotiation', 'Settlement'],
              },
              {
                title: 'Business Solutions',
                items: ['Company Formation', 'Compliance', 'IP Protection', 'Licensing'],
              },
              {
                title: 'Personal Legal Services',
                items: ['Will Drafting', 'Estate Planning', 'Power of Attorney', 'Succession'],
              },
            ].map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-slate-50 dark:bg-slate-900 p-8 rounded-xl border-l-4 border-primary-500"
              >
                <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white mb-4">
                  {category.title}
                </h3>
                <ul className="space-y-3">
                  {category.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                      <span className="w-2 h-2 bg-primary-500 rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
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
              Ready to Get Started?
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Schedule a consultation with our team and discover how we can help you achieve your legal objectives.
            </p>
            <Link to="/appointments">
              <Button size="lg">
                Book Your Consultation
              </Button>
            </Link>
          </motion.div>
        </Container>
      </section>
    </div>
  )
}
