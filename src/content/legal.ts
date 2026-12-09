import type { LegalSection } from '@/components/legal/legal-doc'

export const LEGAL_EFFECTIVE_DATE = 'December 9, 2026'

export const privacySections: LegalSection[] = [
  {
    id: 'who-we-are',
    title: 'Who we are',
    paragraphs: [
      'Softoras (“Softoras,” “we,” “us,” or “our”) provides software products, SaaS platforms, websites, automation, CRM systems, cloud infrastructure, and related professional services. Softoras operates in collaboration with AAM IT Consulting LLC.',
      'This Privacy Policy explains how we collect, use, share, and protect information when you visit softoras.com, use Softoras products or services, or contact us. It applies to Softoras website visitors, prospective clients, and users of Softoras-managed services unless a separate written agreement says otherwise.',
    ],
  },
  {
    id: 'information-we-collect',
    title: 'Information we collect',
    paragraphs: [
      'We collect information you provide directly and information generated when you use our sites or services.',
    ],
    bullets: [
      'Contact and account details: name, email address, phone number, company name, role, and messages you send through forms or email.',
      'Project and service details: requirements, files, credentials you choose to share, and correspondence needed to deliver work.',
      'Billing and subscription details: plan selection, invoicing contacts, and payment status from our payment processors (we do not store full card numbers on Softoras systems).',
      'Technical and usage data: IP address, browser type, device information, pages viewed, referring URLs, and approximate location derived from IP.',
      'Cookies and similar technologies: preferences, analytics, and session continuity as described below.',
    ],
  },
  {
    id: 'how-we-use-information',
    title: 'How we use information',
    paragraphs: ['We use personal information to:'],
    bullets: [
      'Respond to inquiries, prepare proposals, and deliver Softoras products and services.',
      'Create and manage accounts, subscriptions, and support requests.',
      'Process payments, prevent fraud, and keep billing records.',
      'Operate, secure, and improve our websites, products, and infrastructure.',
      'Send service notices, product updates, and—where permitted—marketing communications you can opt out of.',
      'Comply with legal obligations and enforce our Terms of Use.',
    ],
  },
  {
    id: 'sharing',
    title: 'How we share information',
    paragraphs: [
      'We do not sell personal information. We may share information with:',
    ],
    bullets: [
      'AAM IT Consulting LLC and Softoras team members who need it to deliver services.',
      'Service providers such as hosting, email, analytics, CRM, payment, and cloud vendors under confidentiality and data-processing terms.',
      'Professional advisors (legal, accounting) when reasonably required.',
      'Authorities or counterparties when required by law, court order, or to protect rights, safety, and security.',
      'A successor entity in connection with a merger, acquisition, or asset transfer, subject to continued privacy protections.',
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies and analytics',
    paragraphs: [
      'Our websites may use essential cookies for security and basic functionality, and optional analytics cookies to understand traffic and improve content. You can control cookies through your browser settings. Blocking some cookies may affect site features.',
    ],
  },
  {
    id: 'retention-security',
    title: 'Retention and security',
    paragraphs: [
      'We keep information only as long as needed for the purposes above, including contractual, tax, and legal retention needs, then delete or anonymize it where practicable.',
      'We use reasonable administrative, technical, and organizational measures to protect information. No method of transmission or storage is fully secure; please contact us promptly if you believe your account or data has been compromised.',
    ],
  },
  {
    id: 'international',
    title: 'International operations',
    paragraphs: [
      'Softoras and AAM IT Consulting LLC work across the United States, the United Arab Emirates, and Pakistan. Information may be processed in these or other countries where our team or providers operate. Where required, we use appropriate safeguards for cross-border transfers.',
    ],
  },
  {
    id: 'your-choices',
    title: 'Your choices and rights',
    paragraphs: [
      'Depending on where you live, you may have rights to access, correct, delete, or restrict certain personal information, or to object to certain processing. To make a request, email info@softoras.com. We may need to verify your identity before responding.',
      'You can unsubscribe from marketing emails using the link in those messages or by contacting us. Service and billing messages may still be sent when needed to operate your account.',
    ],
  },
  {
    id: 'children',
    title: 'Children',
    paragraphs: [
      'Softoras services are directed to businesses and professionals. We do not knowingly collect personal information from children under 16. If you believe a child has provided information to us, contact info@softoras.com and we will take appropriate steps.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    paragraphs: [
      'We may update this Privacy Policy from time to time. The effective date at the top of the page will change when we do. Continued use of Softoras websites or services after an update means you acknowledge the revised policy.',
    ],
  },
]

export const termsSections: LegalSection[] = [
  {
    id: 'agreement',
    title: 'Agreement to these terms',
    paragraphs: [
      'These Terms of Use (“Terms”) govern your access to Softoras websites, products, SaaS offerings, and related services (collectively, the “Services”). Softoras provides the Services in collaboration with AAM IT Consulting LLC.',
      'By accessing softoras.com, creating an account, starting a subscription, or engaging Softoras for services, you agree to these Terms and our Privacy Policy. If you use the Services on behalf of a company, you represent that you have authority to bind that company.',
    ],
  },
  {
    id: 'services',
    title: 'Services and accounts',
    paragraphs: [
      'Softoras offers custom software, SaaS products (including Softoras ERP where applicable), websites, AI and automation work, CRM configuration, cloud and DevOps services, and related consulting. Specific deliverables, timelines, and fees may be set out in a proposal, statement of work, order form, or product plan (each an “Order”).',
      'You are responsible for account credentials, accurate contact and billing information, and activity under your account. Notify us promptly of unauthorized access.',
    ],
  },
  {
    id: 'subscriptions',
    title: 'Subscriptions, billing, and cancel anytime',
    paragraphs: [
      'Some Softoras products and retainers are offered on a subscription or recurring basis. Fees, billing cycles, and included features are described in the applicable Order or product page.',
    ],
    bullets: [
      'Cancel anytime: You may cancel a subscription at any time by contacting info@softoras.com or through any self-serve cancellation control we provide. Cancellation stops future renewal charges.',
      'Unless an Order says otherwise, cancellation takes effect at the end of the then-current paid billing period, and you retain access until that period ends.',
      'We may change subscription pricing or features with reasonable notice. Continued use after the change takes effect constitutes acceptance for subsequent periods.',
      'You authorize Softoras (or its payment processor) to charge the payment method on file for recurring fees until you cancel.',
    ],
  },
  {
    id: 'refunds',
    title: 'Refunds',
    paragraphs: [
      'Unless required by applicable law or expressly stated in an Order, fees for completed custom work, setup, and elapsed subscription periods are non-refundable. If Softoras cancels a prepaid subscription for convenience (and not for your breach), we will refund any unused prepaid portion on a pro-rata basis.',
      'If you believe a charge was made in error, contact info@softoras.com within 14 days of the charge so we can review it.',
    ],
  },
  {
    id: 'acceptable-use',
    title: 'Acceptable use',
    paragraphs: ['You agree not to:'],
    bullets: [
      'Use the Services unlawfully, or to infringe others’ rights.',
      'Attempt to probe, disrupt, or gain unauthorized access to Softoras systems or other customers’ data.',
      'Upload malware, scrape the site in an abusive way, or overload infrastructure.',
      'Misrepresent your identity or affiliation when contacting Softoras or using accounts.',
      'Resell Softoras Services except as expressly allowed in an Order.',
    ],
  },
  {
    id: 'client-content',
    title: 'Your content and data',
    paragraphs: [
      'You retain ownership of content, data, and materials you provide to Softoras (“Client Materials”). You grant Softoras and AAM IT Consulting LLC a limited license to host, process, and use Client Materials solely to provide the Services.',
      'You represent that you have the rights needed to provide Client Materials and that their use in the Services will not violate law or third-party rights. You are responsible for backups of Client Materials unless an Order includes managed backup obligations.',
    ],
  },
  {
    id: 'ip',
    title: 'Intellectual property',
    paragraphs: [
      'Softoras, AAM IT Consulting LLC, and their licensors own the Softoras brand, websites, product software, templates, documentation, and underlying platform technology, including all related intellectual property rights. These Terms do not transfer ownership of Softoras IP to you.',
      'For custom deliverables created specifically for you under an Order, ownership and license terms in that Order control. If an Order is silent, Softoras grants you a non-exclusive, non-transferable license to use the deliverables for your internal business purposes, while Softoras retains ownership of pre-existing tools, frameworks, libraries, and know-how.',
      'Feedback you share may be used by Softoras to improve products and services without obligation to you.',
    ],
  },
  {
    id: 'third-parties',
    title: 'Third-party services',
    paragraphs: [
      'Softoras often integrates with third-party platforms (for example cloud hosts, CRM tools, payment processors, or AI providers). Those services are governed by their own terms and privacy policies. Softoras is not responsible for third-party outages, policy changes, or data handling outside Softoras control, except as required by an Order or applicable law.',
    ],
  },
  {
    id: 'confidentiality',
    title: 'Confidentiality',
    paragraphs: [
      'Each party may receive non-public information from the other. The receiving party will use reasonable care to protect that information and use it only to perform under these Terms or an Order, except for information that is public, independently developed, or rightfully received from another source without duty of confidentiality.',
    ],
  },
  {
    id: 'warranties',
    title: 'Disclaimers',
    paragraphs: [
      'Except as expressly stated in an Order, the Services are provided “as is” and “as available.” Softoras and AAM IT Consulting LLC disclaim all warranties not required by law, including implied warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that the Services will be uninterrupted or error-free.',
    ],
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    paragraphs: [
      'To the fullest extent permitted by law, Softoras and AAM IT Consulting LLC will not be liable for indirect, incidental, special, consequential, exemplary, or punitive damages, or for lost profits, revenue, goodwill, or data, even if advised of the possibility of such damages.',
      'Except for liability that cannot be limited by law (such as fraud or willful misconduct), the total aggregate liability of Softoras and AAM IT Consulting LLC arising out of or related to the Services will not exceed the fees you paid to Softoras for the Services giving rise to the claim during the twelve (12) months before the event.',
    ],
  },
  {
    id: 'indemnity',
    title: 'Indemnity',
    paragraphs: [
      'You will defend and indemnify Softoras and AAM IT Consulting LLC against claims arising from your misuse of the Services, your Client Materials, or your breach of these Terms, except to the extent caused by Softoras’ willful misconduct.',
    ],
  },
  {
    id: 'suspension-termination',
    title: 'Suspension and termination',
    paragraphs: [
      'We may suspend or terminate access if you breach these Terms, fail to pay fees when due, or create security or legal risk. You may stop using the Services and cancel subscriptions as described above. Provisions that by nature should survive (including IP, confidentiality, liability limits, and governing law) will survive termination.',
    ],
  },
  {
    id: 'governing-law',
    title: 'Governing law and disputes',
    paragraphs: [
      'Softoras maintains contacts and operations connected with the United States, the United Arab Emirates, and Pakistan, and works in collaboration with AAM IT Consulting LLC. Unless an Order specifies otherwise, these Terms are governed by the laws of the State of New York, USA, without regard to conflict-of-law rules.',
      'The parties will first attempt to resolve disputes amicably by contacting info@softoras.com. If unresolved, exclusive venue for court proceedings will be the state or federal courts located in New York, USA, except where mandatory consumer or local law requires otherwise for a particular claim.',
      'Nothing in these Terms limits Softoras from seeking injunctive relief in any jurisdiction to protect intellectual property or confidential information.',
    ],
  },
  {
    id: 'general',
    title: 'General',
    paragraphs: [
      'These Terms, the Privacy Policy, and any applicable Order are the entire agreement between you and Softoras regarding the Services and supersede prior conflicting website terms on the same subject. If there is a conflict between these Terms and an Order, the Order controls for that engagement.',
      'If a provision is unenforceable, the remainder stays in effect. Softoras may update these Terms by posting a revised version with a new effective date. Material changes to ongoing subscriptions will be communicated with reasonable notice where practicable. Continued use after the effective date constitutes acceptance of the updated Terms.',
      'You may not assign these Terms without Softoras’ prior written consent; Softoras may assign them to an affiliate or successor in connection with a corporate transaction.',
    ],
  },
]
