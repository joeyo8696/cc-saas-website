import { faqSchemaFor } from '@/lib/faq'

export const DWELLEX_URL = 'https://www.casecompass.io/dwellex'
export const DWELLEX_META_DESCRIPTION =
  'Manage eviction cases from intake to lockout. Generate notices in bulk, track court dates and sync with Clio. Unlimited users for $399 a month plus per-case fees.'

export const dwellexFaqGroups = [
  {
    title: 'Choosing eviction software',
    items: [
      {
        q: 'What is Dwellex?',
        a: 'Dwellex is online eviction case management software by Case Compass for landlord-tenant law firms. It connects client intake, notice preparation, court dates and lockout coordination in a shared case timeline.',
      },
      {
        q: 'What should a high-volume eviction firm look for in software?',
        a: 'Try a batch with one missing service date, a property in another county and a case that needs a new notice. Check whether staff can find the incomplete row, apply the right court settings and change one case without rebuilding the batch.',
      },
      {
        q: 'Can we use Dwellex for residential and commercial matters?',
        a: 'Yes. Your firm can set up different intake questions, document templates, assignments and timelines for each matter type.',
      },
      {
        q: 'How does Dwellex work alongside Clio?',
        a: 'Dwellex handles eviction workflows such as batch notices and court-specific timelines. Bidirectional Clio sync lets the firm share matter information, tasks and documents between systems and control which documents are visible.',
      },
      {
        q: 'Can we use Dwellex with PracticePanther?',
        a: 'Yes. Dwellex integrates with PracticePanther. Bring a sample matter to the demo so your team can confirm which fields and steps the integration covers for your practice.',
      },
    ],
  },
  {
    title: 'Property manager intake',
    items: [
      {
        q: 'How do property managers send cases to their attorneys?',
        a: 'A property manager can submit tenant details, a lease and a ledger through the client portal. Firm staff review the request before creating the case. For multiple units, the team can import a CSV file.',
      },
      {
        q: 'How do Rent Manager and Yardi connect to Dwellex?',
        a: 'You can import CSV exports from Rent Manager or Yardi and reuse the column mappings. Direct sync is a separate integration option. Confirm the fields and sync setup for your account during onboarding.',
      },
      {
        q: 'Can we screen requests before a client submits them?',
        a: 'Yes. Your firm can configure intake rules around the cases it accepts. For example, if a property is outside the counties you serve, the form can display your explanation in place of the submit button.',
      },
      {
        q: 'What can landlords and property managers see in the portal?',
        a: 'Clients can upload documents and follow notice, filing, hearing and lockout updates for their matters. The firm chooses which steps clients see and assigns access by role.',
      },
      {
        q: 'Can we assign cases by building?',
        a: 'Yes. Set a default team for a property management company, assign staff to individual buildings and override those assignments for specific types of cases. Staff can hand off work during time off.',
      },
    ],
  },
  {
    title: 'Notices and court deadlines',
    items: [
      {
        q: 'Can we generate eviction notices in bulk?',
        a: 'Yes. Import a property management CSV, map the columns and review any flagged rows. Staff can check service dates and preview the notices before finalizing the batch.',
      },
      {
        q: 'Does Dwellex generate state-specific eviction notices?',
        a: 'Yes. Dwellex uses the notice templates and court rules your firm configures, including Pay or Quit notices. Your team reviews the language, dates and jurisdiction for each matter before service.',
      },
      {
        q: 'How does Dwellex track notice-to-vacate deadlines?',
        a: 'Set the notice period in calendar days or court days and add court-specific overrides where needed. Staff can review expiration dates on the case timeline and receive reminders for cure periods, vacate deadlines and hearings.',
      },
      {
        q: 'What happens if service fails or a date changes?',
        a: 'Your firm can build branches into its case timeline for service problems, revised dates or a restart. Each branch can specify who handles the next step and which documents they need.',
      },
      {
        q: 'How can attorneys prepare for a day of eviction hearings?',
        a: 'Trial Lists group hearings by county and court session. Attorneys can review balances and export the docket to Word before going to court.',
      },
      {
        q: 'Can staff review open tasks across all cases?',
        a: 'Yes. The Action Items queue shows the current step and assigned person for each open case. Filter by assignee or search by address to find requests waiting for review or approval.',
      },
    ],
  },
  {
    title: 'Pricing and setup',
    items: [
      {
        q: 'How much does Dwellex cost?',
        a: 'The monthly platform fee is $399 plus a rate based on the number of cases created that month. The rate is $8 per case up to 50 cases, $6.50 for 51–150 and $5 for 151–999. At 1,000 or more cases, contact Case Compass for a custom flat rate.',
      },
      {
        q: 'What would 100 eviction cases cost per month?',
        a: 'At 100 cases, the $6.50 rate applies to all 100 cases. That adds $650 to the $399 platform fee for a monthly estimate of $1,049. Implementation, training and custom integrations are separate.',
      },
      {
        q: 'Do we pay extra for each attorney or paralegal?',
        a: 'No. Dwellex includes unlimited users. Adding staff does not change the monthly platform fee or the rate per case.',
      },
      {
        q: 'What should we bring to an implementation discussion?',
        a: 'Bring your monthly case volume, a list of courts and systems, and a sample workflow with identifying details removed. Case Compass uses these to scope migration, court settings, integrations and training.',
      },
    ],
  },
]

export const dwellexFaqSchema = faqSchemaFor(dwellexFaqGroups.flatMap(group => group.items))

export const dwellexSoftwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': DWELLEX_URL + '#software',
  name: 'Dwellex',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Eviction and landlord-tenant case management',
  operatingSystem: 'Web',
  url: DWELLEX_URL,
  description: DWELLEX_META_DESCRIPTION,
  image: 'https://www.casecompass.io/images/dwellex-dashboard.png',
  publisher: { '@id': 'https://www.casecompass.io/#organization' },
  audience: { '@type': 'BusinessAudience', audienceType: 'Landlord-tenant law firms and property managers' },
  offers: {
    '@type': 'Offer',
    url: DWELLEX_URL + '#pricing',
    description: 'Monthly platform fee for unlimited users plus per-case fees based on volume.',
    price: '399',
    priceCurrency: 'USD',
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: '399',
      priceCurrency: 'USD',
      billingDuration: 'P1M',
      description: 'Monthly platform fee. Per-case fees apply on top of this price.',
    },
  },
  featureList: [
    'State-specific eviction notices including Pay or Quit',
    'Batch notice generation from property management CSV exports',
    'Custom intake forms with eligibility rules that refuse ineligible submissions',
    'Action Items queue for open cases and what each one needs',
    'Visual case timelines with branching steps and client-visible tasks',
    'Configurable courts, notice periods and court-day overrides',
    'Staff assignments by building and timeline with time off and handoffs',
    'Customizable staff home with upcoming dates and notice requests',
    'Landlord and property manager client portal',
    'Clio bidirectional sync',
    'PracticePanther, Rent Manager and Yardi integrations',
    'Unlimited users with role-based access',
  ],
}

export const dwellexBreadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': DWELLEX_URL + '#breadcrumbs',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.casecompass.io' },
    { '@type': 'ListItem', position: 2, name: 'Dwellex', item: DWELLEX_URL },
  ],
}
