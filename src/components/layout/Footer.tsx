import Link from 'next/link'
import Logo from '@/components/layout/logo'
import LocationCards from '@/components/ui/location-cards'
import { ERP_URL, services, site, TAGLINE } from '@/content/site'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer-grid">
        <div className="site-footer-brand">
          <Logo compact />
          <p className="site-footer-tagline">{TAGLINE}</p>
          <p className="site-footer-desc">
            Software, SaaS, AI automation, CRM systems, and cloud infrastructure. Systems your business can run.
          </p>
        </div>

        <div>
          <p className="footer-heading">Services</p>
          <ul className="footer-links">
            {services.map((item) => (
              <li key={item.slug}>
                <Link href={`/services/${item.slug}`}>{item.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="footer-heading">Products</p>
          <ul className="footer-links">
            <li>
              <a href={ERP_URL}>ERP</a>
            </li>
          </ul>
          <p className="footer-heading mt-5">Solutions</p>
          <ul className="footer-links">
            <li><Link href="/solutions">All solutions</Link></li>
          </ul>
          <p className="footer-heading mt-5">Projects</p>
          <ul className="footer-links">
            <li><Link href="/projects">Systems we&apos;ve built</Link></li>
          </ul>
        </div>

        <div>
          <p className="footer-heading">Company</p>
          <ul className="footer-links">
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/privacy">Privacy Policy</Link></li>
            <li><Link href="/terms">Terms of Use</Link></li>
          </ul>
        </div>

        <div className="site-footer-contact">
          <p className="footer-heading">Contact</p>
          <ul className="footer-links">
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          </ul>
        </div>
      </div>

      <div className="wrap site-footer-locations">
        <p className="footer-heading">Our offices</p>
        <LocationCards variant="row" className="mt-4" />
      </div>

      <div className="wrap site-footer-bar">
        <div className="site-footer-legal">
          <p suppressHydrationWarning>© {new Date().getFullYear()} AAM IT Consulting LLC. All rights reserved.</p>
          <p className="site-footer-collab">Softoras In Collaboration with AAM IT Consulting LLC</p>
          <p className="site-footer-legal-links">
            <Link href="/privacy">Privacy Policy</Link>
            <span aria-hidden="true"> · </span>
            <Link href="/terms">Terms of Use</Link>
          </p>
        </div>
        <Link href="/contact" className="footer-cta-link">
          Start a Project →
        </Link>
      </div>
    </footer>
  )
}
