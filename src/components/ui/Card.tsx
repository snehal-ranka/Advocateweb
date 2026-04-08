import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  delay?: number
}

export default function Card({ children, className = '', hover = true, delay = 0 }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={hover ? { y: -8 } : undefined}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className={`bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-lg ${
        hover ? 'hover:shadow-2xl' : ''
      } transition-shadow duration-300 ${className}`}
    >
      {children}
    </motion.div>
  )
}
