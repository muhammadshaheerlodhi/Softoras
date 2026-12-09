import Link from 'next/link'
import { site } from '@/content/site'

export type LegalSection = {
  id: string
  title: string
  paragraphs?: string[]
  bullets?: string[]
  afterBullets?: string[]
}

type LegalDocProps = {
  kicker: string
  title: string
  summary: string
  effectiveDate: string
  sections: LegalSection[]
  relatedHref: string
  relatedLabel: string
}

export default function LegalDoc({
  kicker,
  title,
  summary,
  effectiveDate,
  sections,
  relatedHref,
  relatedLabel,
}: LegalDocProps) {
  return (
    <div className="band band-paper section-y">
      <div className="wrap legal-doc">
        <div className="section-intro-center legal-doc-intro">
          <p className="kicker">{kicker}</p>
          <h1 className="h2 mt-3">{title}</h1>
          <p className="section-desc mx-auto mt-4">{summary}</p>
          <p className="legal-doc-meta mt-4">
            Softoras in collaboration with AAM IT Consulting LLC · Effective {effectiveDate}
          </p>
        </div>

        <div className="legal-doc-body">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="legal-doc-section">
              <h2 className="legal-doc-heading">{section.title}</h2>
              {section.paragraphs?.map((text, index) => (
                <p key={`${section.id}-p-${index}`} className="legal-doc-copy">
                  {text}
                </p>
              ))}
              {section.bullets ? (
                <ul className="legal-doc-list">
                  {section.bullets.map((item, index) => (
                    <li key={`${section.id}-b-${index}`}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.afterBullets?.map((text, index) => (
                <p key={`${section.id}-a-${index}`} className="legal-doc-copy">
                  {text}
                </p>
              ))}
            </section>
          ))}

          <section className="legal-doc-section" id="contact">
            <h2 className="legal-doc-heading">Contact</h2>
            <p className="legal-doc-copy">
              Questions about these terms or your Softoras account can be sent to{' '}
              <a href={`mailto:${site.email}`}>{site.email}</a>. Softoras operates with offices in the
              United States, the United Arab Emirates, and Pakistan:
            </p>
            <ul className="legal-doc-list">
              <li>
                USA (Head Office): {site.offices.usa} ·{' '}
                <a href={site.phones.usa.href}>{site.phones.usa.label}</a>
              </li>
              <li>
                UAE: {site.offices.uae} · <a href={site.phones.uae.href}>{site.phones.uae.label}</a>
              </li>
              <li>
                Pakistan: {site.offices.pakistan} ·{' '}
                <a href={site.phones.pakistan.href}>{site.phones.pakistan.label}</a>
              </li>
            </ul>
          </section>
        </div>

        <div className="legal-doc-footer">
          <Link href={relatedHref} className="text-sm font-semibold text-[var(--accent)]">
            {relatedLabel} →
          </Link>
          <Link href="/contact" className="text-sm font-semibold text-[var(--accent)]">
            Contact Softoras →
          </Link>
        </div>
      </div>
    </div>
  )
}
