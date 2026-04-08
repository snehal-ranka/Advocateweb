import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Container from '@components/ui/Container'
import Button from '@components/ui/Button'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 dark:from-slate-900 to-white dark:to-slate-950">
      <Container>
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="font-serif text-9xl md:text-10xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
              404
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Page Not Found
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto">
              Sorry, we couldn't find the page you're looking for. It might have been moved or deleted.
            </p>

            <Link to="/">
              <Button size="lg">
                <ArrowLeft size={20} />
                Back to Home
              </Button>
            </Link>
          </motion.div>

          {/* Decorative Elements */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="fixed top-20 right-20 w-96 h-96 bg-primary-500 rounded-full blur-3xl opacity-10 pointer-events-none"
          ></motion.div>
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="fixed bottom-20 left-20 w-96 h-96 bg-navy-500 rounded-full blur-3xl opacity-10 pointer-events-none"
          ></motion.div>
        </div>
      </Container>
    </div>
  )
}
