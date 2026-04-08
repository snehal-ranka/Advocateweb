import { ReactNode } from 'react'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  description?: ReactNode
  centered?: boolean
}

export default function SectionHeader({
  title,
  subtitle,
  description,
  centered = true,
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? 'text-center' : ''}`}>
      {subtitle && (
        <p className="text-primary-600 dark:text-primary-400 text-sm font-semibold uppercase tracking-wider mb-2">
          {subtitle}
        </p>
      )}
      <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">
        {title}
      </h2>
      {description && (
        <div className={`max-w-2xl ${centered ? 'mx-auto' : ''}`}>
          {typeof description === 'string' ? (
            <p className="text-slate-600 dark:text-slate-400 text-lg">
              {description}
            </p>
          ) : (
            description
          )}
        </div>
      )}
    </div>
  )
}
