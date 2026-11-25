import { Link } from 'react-router-dom'
import type { SiteImage } from '../data/images'

type Props = {
  to: string
  name: string
  image: SiteImage
  priority?: boolean
}

export function RitualCard({ to, name, image, priority = false }: Props) {
  return (
    <article className="group">
      <Link to={to} className="block focus-visible:outline-offset-4">
        <div className="overflow-hidden rounded-sm bg-brand-secondary/40">
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
        <h3 className="mt-4 font-heading text-xl leading-snug text-brand-ink sm:mt-5 sm:text-2xl">
          {name}
        </h3>
      </Link>
    </article>
  )
}
