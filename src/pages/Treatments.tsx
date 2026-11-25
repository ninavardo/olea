import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { RitualCard } from '../components/RitualCard'
import { SectionHeading } from '../components/SectionHeading'
import { siteMeta } from '../data/site'
import { usePreferences } from '../context/PreferencesContext'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function Treatments() {
  const { t } = usePreferences()
  useDocumentTitle(t.pages.treatments.title)
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '')
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [location.hash])

  return (
    <div className="mx-auto max-w-content px-5 py-16 md:px-8 md:py-24">
      <Reveal>
        <SectionHeading
          eyebrow={t.treatmentsPage.eyebrow}
          title={t.treatmentsPage.title}
          subtitle={t.treatmentsPage.subtitle}
        />
      </Reveal>

      <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {siteMeta.rituals.map((ritual, i) => {
          const copy = t.rituals[ritual.id]
          return (
            <Reveal key={ritual.id} delayMs={i * 60}>
              <div id={ritual.id} className="scroll-mt-28">
                <RitualCard
                  to={`/treatments#${ritual.id}`}
                  name={copy.name}
                  image={ritual.image}
                  priority={i < 2}
                />
              </div>
            </Reveal>
          )
        })}
      </div>

      <Reveal>
        <div className="mt-20 rounded-sm bg-brand-primary px-8 py-12 text-center">
          <p className="font-heading text-3xl text-brand-cream">
            {t.treatmentsPage.readyTitle}
          </p>
          <div className="mt-6 flex justify-center">
            <Button
              to="/contact"
              className="!bg-brand-cream !text-brand-primary hover:!bg-brand-secondary hover:!text-brand-ink"
            >
              {t.home.contactCta}
            </Button>
          </div>
        </div>
      </Reveal>
    </div>
  )
}
