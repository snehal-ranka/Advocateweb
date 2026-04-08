import { motion } from 'framer-motion'
import { Award, BookOpen, Target, Zap } from 'lucide-react'
import Container from '@components/ui/Container'
import SectionHeader from '@components/ui/SectionHeader'
import { ADVOCATE_INFO } from '@utils/constants'

export default function About() {
  const achievements = [
    { icon: Award, label: 'Awards', value: '12+' },
    { icon: BookOpen, label: 'Published Articles', value: '25+' },
    { icon: Target, label: 'Success Rate', value: '95%' },
    { icon: Zap, label: 'Active Cases', value: '50+' },
  ]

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
              About the Advocate
            </p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6">
              Meet Rajesh Kumar
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              A passionate legal professional dedicated to delivering excellence and justice
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Profile Section */}
      <section className="py-20 md:py-32 bg-white dark:bg-slate-950">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=600&fit=crop"
                  alt="Advocate Rajesh Kumar"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="mb-8">
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
                  {ADVOCATE_INFO.name}
                </h2>
                <p className="text-primary-600 dark:text-primary-400 font-semibold text-lg mb-6">
                  {ADVOCATE_INFO.title}
                </p>
                <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed mb-6">
                  {ADVOCATE_INFO.description}
                </p>
              </div>

              {/* Key Info */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Experience</p>
                  <p className="font-bold text-slate-900 dark:text-white text-lg">{ADVOCATE_INFO.experience}</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Expertise</p>
                  <p className="font-bold text-slate-900 dark:text-white text-lg">{ADVOCATE_INFO.specialties.length} Areas</p>
                </div>
              </div>

              {/* Specialties */}
              <div>
                <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white mb-4">
                  Specialties
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {ADVOCATE_INFO.specialties.map((specialty, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-primary-500 rounded-full"></span>
                      <span className="text-slate-700 dark:text-slate-300">{specialty}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Achievements */}
      <section className="py-20 md:py-32 bg-slate-50 dark:bg-slate-900">
        <Container>
          <SectionHeader
            title="Achievements"
            subtitle="Recognition"
            centered
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="flex items-center justify-center w-16 h-16 mx-auto bg-primary-100 dark:bg-primary-900 rounded-full mb-4">
                    <Icon className="text-primary-600 dark:text-primary-400" size={32} />
                  </div>
                  <p className="font-serif text-4xl font-bold text-slate-900 dark:text-white mb-2">
                    {item.value}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">{item.label}</p>
                </motion.div>
              )
            })}
          </div>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-32 bg-white dark:bg-slate-950">
        <Container>
          <SectionHeader
            title="Mission & Vision"
            subtitle="Our Commitment"
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary-50 dark:from-primary-900 to-primary-100 dark:to-slate-800 p-8 rounded-xl"
            >
              <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Our Mission
              </h3>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                To provide accessible, excellent legal services that empower individuals and businesses to understand their rights and achieve just outcomes. We are committed to advocating with integrity, professionalism, and unwavering dedication to our clients' interests.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-navy-50 dark:from-navy-900 to-navy-100 dark:to-slate-800 p-8 rounded-xl"
            >
              <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Our Vision
              </h3>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                To be recognized as the most trusted legal advocate in Nagpur, setting benchmarks for legal excellence, ethical practice, and client satisfaction. We aspire to build a practice where justice is not just delivered but celebrated.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Qualifications */}
      <section className="py-20 md:py-32 bg-slate-50 dark:bg-slate-900">
        <Container>
          <SectionHeader
            title="Qualifications & Certifications"
            subtitle="Credentials"
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { title: 'Bachelor of Laws (LLB)', institution: 'Nagpur University' },
              { title: 'Master of Laws (LLM)', institution: 'Delhi University' },
              { title: 'Practiced Advocate', institution: 'High Court of Bombay' },
              { title: 'Certified Mediator', institution: 'National Law School' },
              { title: 'Corporate Law Specialist', institution: 'Indian Bar Association' },
              { title: 'Continuous Legal Education', institution: 'Updated Annually' },
            ].map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-slate-800 p-6 rounded-lg border-l-4 border-primary-500"
              >
                <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
                  {cert.title}
                </h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  {cert.institution}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  )
}
