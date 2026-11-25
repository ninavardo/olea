import { Link } from 'react-router-dom'
import { siteMeta } from '../data/site'
import { usePreferences } from '../context/PreferencesContext'
import { Logo } from './Logo'
import { OliveDivider } from './OliveDivider'

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v7h3v-7h2.5l.5-3H14V9z" />
    </svg>
  )
}

export function Footer() {
  const { t } = usePreferences()

  return (
    <footer className="border-t border-brand-ink/10 bg-brand-secondary/30">
      <div className="mx-auto max-w-content safe-px py-12 safe-pb md:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 md:gap-12 lg:grid-cols-3">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-ink/70">
              {t.footer.blurb}
            </p>
            <OliveDivider className="justify-start pt-6" />
          </div>

          <div>
            <h3 className="font-heading text-lg text-brand-ink">{t.footer.visit}</h3>
            <address className="mt-4 not-italic text-sm leading-relaxed text-brand-ink/70">
              <p>{t.contact.addressLine1}</p>
              <p>{t.contact.addressLine2}</p>
              <p className="mt-3">
                <a
                  href={siteMeta.contact.phoneHref}
                  className="touch-target inline-flex items-center text-base font-medium text-brand-ink hover:text-brand-primary"
                >
                  {siteMeta.contact.phoneDisplay}
                </a>
              </p>
            </address>
            <ul className="mt-4 space-y-1 text-sm text-brand-ink/70">
              {t.contact.hours.map((row) => (
                <li key={row.days}>
                  <span className="text-brand-ink/50">{row.days}: </span>
                  {row.time}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs uppercase tracking-[0.14em] text-brand-accent">
              ★ {t.contact.ratingLabel}
            </p>
          </div>

          <div>
            <h3 className="font-heading text-lg text-brand-ink">{t.footer.explore}</h3>
            <ul className="mt-4 space-y-1">
              {t.footer.quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="touch-target inline-flex items-center text-sm text-brand-ink/70 transition-colors hover:text-brand-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex gap-3">
              <a
                href={siteMeta.social.instagram.href}
                target="_blank"
                rel="noreferrer"
                className="touch-target inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-ink/15 text-brand-ink transition-colors hover:border-brand-primary hover:text-brand-primary"
                aria-label={t.social.instagram}
              >
                <InstagramIcon />
              </a>
              <a
                href={siteMeta.social.facebook.href}
                target="_blank"
                rel="noreferrer"
                className="touch-target inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-ink/15 text-brand-ink transition-colors hover:border-brand-primary hover:text-brand-primary"
                aria-label={t.social.facebook}
              >
                <FacebookIcon />
              </a>
            </div>
          </div>
        </div>

        <p className="mt-12 border-t border-brand-ink/10 pt-6 text-center text-xs leading-relaxed text-brand-ink/50 md:mt-14">
          {t.footer.copyright}
        </p>
      </div>
    </footer>
  )
}
