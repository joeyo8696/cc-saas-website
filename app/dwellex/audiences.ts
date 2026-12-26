export type Audience = {
  slug: string
  label: string
  heading: string
  title: string
  description: string
  lead: string
  example: string
  tasks: { unit: string; status: string; action: string }[]
  workflow: string
  steps: { title: string; body: string }[]
  feature: string
  detail: string
  image: string
  alt: string
  faqs: { q: string; a: string }[]
  demo: string
}

export const attorneys: Audience = {
  slug: 'eviction-attorneys',
  label: 'Eviction attorneys',
  heading: 'Case management for',
  title: 'Case Management for Eviction Attorneys | Dwellex',
  description: 'Manage high-volume eviction matters with Dwellex. Review batch notices, assign work by building, track court deadlines and prepare hearing lists by county.',
  lead: 'Dwellex gives attorneys and paralegals one queue for eviction matters across properties. See which requests need a decision, which notices need review and who owns the next step.',
  example: 'Firm action items',
  tasks: [
    { unit: '4B', status: 'Intake pending', action: 'Check the lease and ledger against the intake answers before opening the matter.' },
    { unit: '6A', status: 'Notice review', action: 'Review the flagged service date and preview the notice before approving the batch.' },
    { unit: '8C', status: 'Hearing scheduled', action: 'Open the trial list for the county and court session. Review the balance with the assigned attorney.' },
  ],
  workflow: 'From a batch of requests to a hearing list',
  steps: [
    { title: 'Route new matters', body: 'Set default assignments for a property management company. Override them by building or matter type when a different paralegal handles the file.' },
    { title: 'Review notices together', body: 'Reuse saved CSV mappings and check flagged rows. Preview notices against your firm’s templates, notice periods and court settings.' },
    { title: 'Prepare the docket', body: 'Group hearings by county and session, review balances and export the trial list to Word. Track follow-up work on each matter’s timeline.' },
  ],
  feature: 'Which files are waiting on the firm?',
  detail: 'Filter Action Items to show work waiting on your team. Search by address, step or assignee, then review requests that need the same response together. If service fails on one file, follow that matter’s alternate timeline without changing the others.',
  image: '/images/dwellex-action-items.png',
  alt: 'Dwellex Action Items queue with open cases, addresses, current steps and assigned staff',
  faqs: [
    { q: 'How can we manage eviction cases across several courts?', a: 'Configure the courts and notice types your firm uses. Set notice periods in calendar days or court days, add court-specific overrides and review the dates on each matter before finalizing documents.' },
    { q: 'Can attorneys keep using Clio?', a: 'Yes. Dwellex supports two-way sync for Clio matters, tasks and documents. Your firm controls the sync scope and document visibility.' },
    { q: 'How do we cover a paralegal’s cases during time off?', a: 'Schedule the absence and reassign work. The covering team member can use the case timeline to see the current step, assigned tasks and required documents.' },
    { q: 'Can a property manager follow a case without seeing internal tasks?', a: 'Yes. Your firm chooses which timeline steps clients can see. Property managers can check shared updates in the portal while staff manage internal assignments.' },
    { q: 'Does adding attorneys increase the subscription price?', a: 'Dwellex includes unlimited users. The monthly platform fee is $399 plus fees based on cases created that month. At 1,000 or more cases, ask about a custom flat rate.' },
  ],
  demo: 'Bring an anonymized example of a notice batch or court list. Walk through review, assignments and hearing preparation with your team.',
}

export const managers: Audience = {
  slug: 'property-managers',
  label: 'Property managers',
  heading: 'Eviction tracking for',
  title: 'Eviction Tracking for Property Managers | Dwellex',
  description: 'Send eviction requests and documents to your law firm with Dwellex. Track notices, hearing dates and outstanding requests by unit in the property manager portal.',
  lead: 'Use your law firm’s Dwellex portal to send leases and ledgers, submit multiple units together and check case progress. Site staff can see what the attorney needs before they send another status email.',
  example: 'Property manager portal',
  tasks: [
    { unit: '4B', status: 'Ledger requested', action: 'Upload the updated ledger for Unit 4B so the firm can finish reviewing the request.' },
    { unit: '6A', status: 'With attorney', action: 'The firm has the documents for Unit 6A. Check the timeline for the next update before sending another copy.' },
    { unit: '8C', status: 'Hearing scheduled', action: 'Check the hearing date for Unit 8C and review any outstanding tasks your attorney has shared.' },
  ],
  workflow: 'Send a request and follow it by unit',
  steps: [
    { title: 'Gather the documents', body: 'Enter property and tenant details in your firm’s intake form. Attach the lease, ledger and supporting documents to the request.' },
    { title: 'Send several units at once', body: 'Export a CSV from Yardi or Rent Manager. Your attorney’s team can reuse column mappings and review flagged rows before preparing notices.' },
    { title: 'Check the timeline', body: 'Follow shared notice, filing, hearing and lockout updates. When the firm requests a document, open the matter for that unit and upload it there.' },
  ],
  feature: 'What happens to your spreadsheet?',
  detail: 'Your law firm reviews the batch in Dwellex before creating notices. If one row needs a correction, the team can identify the unit and ask for the missing details. Submitting the file does not file an eviction with the court.',
  image: '/images/dwellex-batch-notices.png',
  alt: 'Law firm view of the Dwellex batch notice screen for selecting a client and uploading a CSV',
  faqs: [
    { q: 'Can I submit a single unit without a spreadsheet?', a: 'Yes. Use your attorney’s intake form to send a single request with the lease and ledger. A CSV is an option for larger batches.' },
    { q: 'Does Dwellex replace Yardi or Rent Manager?', a: 'No. Keep your property management system and send exports to your firm. Direct sync is a separate option. Confirm available fields and setup with the firm and Case Compass.' },
    { q: 'Who reviews an eviction request?', a: 'The law firm reviews the submission before opening the case. Your team provides the documents and can follow the steps the firm shares through the portal.' },
    { q: 'Can regional managers and site staff have different access?', a: 'Yes. Role-based permissions control access for regional managers, site staff and owners. Ask your firm to review which matters and updates each role should see.' },
    { q: 'What if our eviction attorney does not use Dwellex yet?', a: 'Invite your attorney to a demo. Bring a sample export with identifying details removed so you can review the intake process, document handoff and portal together.' },
  ],
  demo: 'Invite your eviction attorney to a walkthrough. See how a request moves from your property team to the firm and which updates come back to the portal.',
}
