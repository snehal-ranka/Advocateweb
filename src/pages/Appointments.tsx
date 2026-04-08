import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, Send } from 'lucide-react'
import Container from '@components/ui/Container'
import SectionHeader from '@components/ui/SectionHeader'
import Button from '@components/ui/Button'
import { validateAppointmentForm, FormErrors } from '@utils/validation'
import { TIME_SLOTS, CONSULTATION_TYPES } from '@utils/constants'

export default function Appointments() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    subject: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Generate available dates (next 30 days, excluding weekends)
  const getAvailableDates = () => {
    const dates = []
    const today = new Date()
    
    for (let i = 1; i <= 30; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      
      // Skip Sundays (0) and Saturdays (6)
      if (date.getDay() !== 0 && date.getDay() !== 6) {
        dates.push(date.toISOString().split('T')[0])
      }
    }
    return dates
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const newErrors = validateAppointmentForm(formData)
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsSubmitting(true)
    setTimeout(() => {
      setSubmitted(true)
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        subject: '',
      })
      setIsSubmitting(false)
      setTimeout(() => setSubmitted(false), 5000)
    }, 1500)
  }

  const availableDates = getAvailableDates()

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
              Schedule Your Time
            </p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6">
              Book a Consultation
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Schedule a convenient time to discuss your legal needs with our expert team
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Appointment Booking */}
      <section className="py-20 md:py-32 bg-white dark:bg-slate-950">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Info Section */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <SectionHeader
                title="Ready to Meet?"
                subtitle="Schedule"
                centered={false}
              />

              <div className="space-y-8 mb-8">
                <div className="bg-gradient-to-br from-primary-50 dark:from-primary-900 to-primary-100 dark:to-slate-800 p-8 rounded-xl">
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                    Consultation Duration
                  </h3>
                  <p className="text-slate-700 dark:text-slate-300">
                    Initial consultations are typically 30-45 minutes, providing ample time to understand your case and discuss potential solutions.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-navy-50 dark:from-navy-900 to-navy-100 dark:to-slate-800 p-8 rounded-xl">
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                    Available Days
                  </h3>
                  <p className="text-slate-700 dark:text-slate-300">
                    Monday to Friday: 9:00 AM - 6:00 PM<br />
                    Saturday: 10:00 AM - 3:00 PM<br />
                    (Sundays and holidays closed)
                  </p>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-primary-500 p-6 rounded">
                  <p className="text-slate-700 dark:text-slate-300 text-sm">
                    <span className="font-semibold">Note:</span> You'll receive a confirmation email with meeting details. Please confirm your appointment at least 24 hours in advance.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Booking Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-xl">
                <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white mb-6">
                  Book Your Slot
                </h2>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-green-100 dark:bg-green-900 border border-green-300 dark:border-green-700 text-green-800 dark:text-green-200 rounded-lg"
                  >
                    <p className="font-semibold">Appointment Requested!</p>
                    <p className="text-sm">Check your email for confirmation details.</p>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 transition-ring duration-300 ${
                        errors.name
                          ? 'border-red-500 focus:ring-red-500'
                          : 'border-slate-300 dark:border-slate-700 focus:ring-primary-500'
                      }`}
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 transition-ring duration-300 ${
                        errors.email
                          ? 'border-red-500 focus:ring-red-500'
                          : 'border-slate-300 dark:border-slate-700 focus:ring-primary-500'
                      }`}
                      placeholder="your@email.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 transition-ring duration-300 ${
                        errors.phone
                          ? 'border-red-500 focus:ring-red-500'
                          : 'border-slate-300 dark:border-slate-700 focus:ring-primary-500'
                      }`}
                      placeholder="+91 XXXXX XXXXX"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                    )}
                  </div>

                  {/* Consultation Type */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Consultation Type *
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 transition-ring duration-300 ${
                        errors.subject
                          ? 'border-red-500 focus:ring-red-500'
                          : 'border-slate-300 dark:border-slate-700 focus:ring-primary-500'
                      }`}
                    >
                      <option value="">Select a type...</option>
                      {CONSULTATION_TYPES.map(type => (
                        <option key={type.id} value={type.id}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                    {errors.subject && (
                      <p className="text-red-500 text-sm mt-1">{errors.subject}</p>
                    )}
                  </div>

                  {/* Date */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Preferred Date *
                    </label>
                    <div className="flex items-center gap-2">
                      <Calendar size={18} className="text-slate-400" />
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        min={availableDates[0]}
                        max={availableDates[availableDates.length - 1]}
                        className={`flex-1 px-4 py-2 border rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 transition-ring duration-300 ${
                          errors.date
                            ? 'border-red-500 focus:ring-red-500'
                            : 'border-slate-300 dark:border-slate-700 focus:ring-primary-500'
                        }`}
                      />
                    </div>
                    {errors.date && (
                      <p className="text-red-500 text-sm mt-1">{errors.date}</p>
                    )}
                  </div>

                  {/* Time */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                      Preferred Time *
                    </label>
                    <div className="flex items-center gap-2">
                      <Clock size={18} className="text-slate-400" />
                      <select
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        className={`flex-1 px-4 py-2 border rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 transition-ring duration-300 ${
                          errors.time
                            ? 'border-red-500 focus:ring-red-500'
                            : 'border-slate-300 dark:border-slate-700 focus:ring-primary-500'
                        }`}
                      >
                        <option value="">Select a time...</option>
                        {TIME_SLOTS.map(slot => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.time && (
                      <p className="text-red-500 text-sm mt-1">{errors.time}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full"
                  >
                    {isSubmitting ? 'Booking...' : ''}
                    <Send size={18} />
                    {!isSubmitting && 'Book Appointment'}
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Why Book with Us */}
      <section className="py-20 md:py-32 bg-slate-50 dark:bg-slate-900">
        <Container>
          <SectionHeader
            title="Why Book with Us"
            subtitle="Benefits"
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Expert Guidance',
                description: 'Get direct access to experienced legal professional with deep expertise in multiple domains',
              },
              {
                title: 'Flexible Scheduling',
                description: 'Book at your convenience with flexible date and time slots that work for you',
              },
              {
                title: 'Personalized Approach',
                description: 'Every consultation is tailored to your specific legal needs and concerns',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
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
    </div>
  )
}
