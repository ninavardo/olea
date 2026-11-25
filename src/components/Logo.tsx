import { Link } from 'react-router-dom'
import { siteMeta } from '../data/site'

type Props = {
  className?: string
  to?: string
  /** Slightly larger mark for footer / hero accents */
  size?: 'sm' | 'md' | 'lg'
}

export function Logo({ className = '', to = '/', size = 'md' }: Props) {
  const heights = {
    sm: 'h-10 sm:h-11',
    md: 'h-12 sm:h-14',
    lg: 'h-16 sm:h-20',
  }

  const img = (
    <img
      src={siteMeta.logoSrc}
      alt={siteMeta.fullName}
      width={160}
      height={160}
      className={`${heights[size]} w-auto object-contain`}
      decoding="async"
    />
  )

  return (
    <Link
      to={to}
      className={`inline-flex items-center focus-visible:outline-offset-4 ${className}`}
      aria-label={`${siteMeta.fullName} home`}
    >
      {img}
    </Link>
  )
}
