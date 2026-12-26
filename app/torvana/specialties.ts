import type { TorvanaFaqItem } from './torvanaContent'

export type Specialty = {
  slug: string
  label: string
  title: string
  description: string
  audience: string
  lead: string
  example: string
  steps: { title: string; detail: string; update: string }[]
  section: string
  rationale: string
  capabilities: { title: string; body: string }[]
  screenshot: { src: string; width: number; height: number; alt: string }
  faqs: TorvanaFaqItem[]
  demo: string
}

export const imaging: Specialty = {
  slug: 'imaging-centers',
  label: 'Imaging centers',
  title: 'Personal Injury Referral Software for Imaging Centers | Torvana',
  description: 'Manage attorney referrals for MRI, CT and X-ray visits. Collect exam details, confirm appointments and share records through Torvana alongside your PACS or RIS.',
  audience: 'imaging centers',
  lead: 'Torvana brings attorney referrals, exam intake and scheduling together for radiology teams. Patients fill out forms on their phones. Referring firms can check appointment and records status without calling your front desk.',
  example: 'MRI referral',
  steps: [
    {
      title: 'Collect exam details',
      detail: 'After your team accepts a referral, send a mobile intake link for the exam type, body region, screening questions and signed authorization.',
      update: 'Patient intake complete',
    },
    {
      title: 'Confirm the appointment',
      detail: 'Your scheduler confirms the site and time. The referring firm can check the appointment in its own portal.',
      update: 'MRI confirmed · Thursday, 10:30 AM',
    },
    {
      title: 'Share the records',
      detail: 'After records arrive, the referring attorney can download the available packet, itemized bill and medical chronology for this case.',
      update: 'Records ready for review',
    },
  ],
  section: 'Which scans still need a time slot?',
  rationale: 'An accepted referral and a confirmed appointment are two different milestones. Give the front desk a way to check both before calling a patient or updating a firm.',
  capabilities: [
    { title: 'Find incomplete intake', body: 'Filter patients by referral status or referring attorney. Open the original answers to check what the patient has already provided.' },
    { title: 'Coordinate across locations', body: 'Use the weekly appointment board to check the exam, location and visit status. Your team can see which appointments are confirmed and which need follow-up.' },
    { title: 'Keep your PACS or RIS', body: 'Review your existing scheduling interface with Case Compass during onboarding. Confirm which appointment fields can sync and which steps your staff will continue to handle.' },
  ],
  screenshot: {
    src: '/images/torvana-appointments.png', width: 1308, height: 810,
    alt: 'Torvana weekly imaging appointment board with location filters and color-coded visits',
  },
  faqs: [
    { q: 'How does Torvana handle an MRI referral from a law firm?', a: 'The imaging center can review the referral, send a patient intake link and confirm an appointment. The firm can follow intake, scheduling and record delivery for its own referrals in the attorney portal.' },
    { q: 'Can patients complete imaging paperwork before their visit?', a: 'Yes. Patients can open a link in a mobile browser to provide health history, exam and body region details, complete implant screening questions and sign authorizations. They do not need to install an app.' },
    { q: 'Can we keep our radiology information system and PACS?', a: 'Yes. Torvana runs alongside your radiology information system (RIS) and picture archiving and communication system (PACS). Integration depends on the interfaces available at your center. Ask to see how one confirmed appointment would move between your systems.' },
    { q: 'Can our center manage more than MRI referrals?', a: 'Yes. Torvana supports diagnostic imaging workflows for CT, X-ray, ultrasound, PET and other exams. Your team can tailor the intake questions to the exam type.' },
  ],
  demo: 'Follow an MRI referral from the first form to the records packet. Bring the names of your scheduling and imaging systems so we can discuss how they fit.',
}

export const orthopedics: Specialty = {
  slug: 'orthopedics',
  label: 'Orthopedics',
  title: 'Personal Injury Referral Software for Orthopedics | Torvana',
  description: 'Track attorney referrals across orthopedic visits, follow-ups, medical liens and settlements. Give staff, referring firms and funders separate views in Torvana.',
  audience: 'orthopedic practices',
  lead: 'Torvana keeps the referral, visit history and outstanding balance together across a course of orthopedic care. Staff can follow up with patients while attorneys and funders check the cases you share with them.',
  example: 'Orthopedic referral',
  steps: [
    {
      title: 'Review the referral',
      detail: 'Check the referring firm, patient answers and referral history. Once accepted, send intake forms and confirm the first orthopedic visit.',
      update: 'Initial visit confirmed',
    },
    {
      title: 'Coordinate follow-up visits',
      detail: 'Review messages and prior visits on the patient profile. Schedule a return visit and set reminders for the patient.',
      update: 'Follow-up appointment confirmed',
    },
    {
      title: 'Track the open balance',
      detail: 'When treatment ends, billing staff can find unsettled cases, review the lien and record payments or reductions as they arrive.',
      update: 'Treatment complete · Lien outstanding',
    },
  ],
  section: 'Which cases still have a balance after treatment?',
  rationale: 'The last orthopedic visit can come months before a settlement. Give billing staff a clear list of cases to revisit without losing the history of the referral.',
  capabilities: [
    { title: 'Review charges by visit', body: 'Open the case to see charges by provider and visit, payments, adjustments and the remaining balance. Check medical lien or letter of protection status alongside those amounts.' },
    { title: 'Prioritize unsettled cases', body: 'Sort the post-treatment queue by time waiting and review the funder and lien status. Set thresholds for the cases that need another look.' },
    { title: 'Reconcile settlements across offices', body: 'Compare charged, settled and collected amounts by location. Export the report or schedule it for your billing team.' },
  ],
  screenshot: {
    src: '/images/torvana-reports-queue.png', width: 1400, height: 766,
    alt: 'Torvana post-treatment queue showing time since treatment, case balances and lien status',
  },
  faqs: [
    { q: 'Can we track an orthopedic referral across multiple visits?', a: 'Yes. Staff can review the patient’s intake answers, appointment history, communications and charges on the case. The team can schedule follow-ups and check the balance as visits accumulate.' },
    { q: 'What can a referring attorney see?', a: 'Each firm can follow its own referrals, including intake progress, appointment confirmation, record delivery and lien status. It cannot browse referrals from other law firms.' },
    { q: 'How do we track letters of protection and medical liens?', a: 'Staff can review letter of protection (LOP) and lien status with charges, adjustments and payments. After treatment, the post-treatment queue helps the billing team find cases awaiting resolution.' },
    { q: 'Can a funder see every orthopedic case?', a: 'No. A funder sees only cases it funds. The practice can limit access by provider or location and choose whether to show names, patient numbers, charges, advances and settlement details.' },
    { q: 'Does Torvana replace our orthopedic EHR?', a: 'No. Keep your existing electronic health record. Case Compass reviews the available interfaces with your practice to determine how appointment and intake data can move between systems.' },
  ],
  demo: 'Walk through a sample orthopedic case with multiple visits, a medical lien and a pending settlement. See what the front desk, billing staff and referring firm can each access.',
}

export const surgery: Specialty = {
  slug: 'surgery-centers',
  label: 'Surgery centers',
  title: 'Personal Injury Referral Software for Surgery Centers | Torvana',
  description: 'Review attorney referrals, collect pre-op paperwork and confirm appointments. Track records and medical liens for ambulatory surgery centers with Torvana.',
  audience: 'surgery centers',
  lead: 'Torvana helps ambulatory surgery centers manage personal injury referrals from law firms. Your team can review the attorney’s notes, collect signed forms before arrival and confirm the appointment. The firm can check progress in its own portal.',
  example: 'Surgery referral',
  steps: [
    {
      title: 'Review the attorney’s referral',
      detail: 'Open the referral to see the firm, patient details and case notes. Accept the referral to send the patient an intake link.',
      update: 'Referral accepted · Intake link sent',
    },
    {
      title: 'Collect pre-op paperwork',
      detail: 'The patient enters their health history and signs forms on a phone. Staff can review the original answers before the visit.',
      update: 'Intake complete · Forms signed',
    },
    {
      title: 'Confirm the visit',
      detail: 'Once your team sets the date, confirm the appointment in Torvana. The referring firm can see the confirmation without calling the center.',
      update: 'Appointment confirmed · Tuesday, 8 AM',
    },
  ],
  section: 'Which referrals still need a decision?',
  rationale: 'A firm may ask whether you accepted a case while your scheduler is waiting for paperwork on another. Start with the referral queue to see which patient needs the next call.',
  capabilities: [
    { title: 'Separate new referrals from accepted cases', body: 'Switch between waiting, accepted and declined referrals. Read the attorney’s note alongside the patient’s details before responding.' },
    { title: 'Check the paperwork before calling', body: 'For an accepted case, open the patient profile to review intake answers and signed forms. Follow up on missing details without asking the patient to start over.' },
    { title: 'Give billing staff the case history', body: 'After the visit, staff can review charges, the referring firm and the medical lien together. As payments arrive, they can record them against the open balance.' },
  ],
  screenshot: {
    src: '/images/torvana-referral-review.png', width: 1308, height: 810,
    alt: 'Torvana referral queue with attorney notes, waiting referrals and controls to accept or decline each case',
  },
  faqs: [
    { q: 'Does accepting a referral book a surgery date?', a: 'No. Accepting the referral starts patient intake. Your center manages the schedule and confirms the appointment separately. The attorney portal shows intake and appointment status separately.' },
    { q: 'Can patients complete paperwork before arriving at our surgery center?', a: 'Yes. Patients open a browser link to enter their health history and sign forms and records authorizations. They do not need to install an app. Your clinical team still handles preoperative assessment and clearance.' },
    { q: 'How can a law firm check on records after a procedure?', a: 'The referring firm can see when records for its case have been requested and retrieved. Once available, the firm can download the records packet, itemized bill and chronology through the portal.' },
    { q: 'Can an ambulatory surgery center keep its existing EHR?', a: 'Yes. Torvana works alongside your electronic health record. During onboarding, Case Compass reviews your scheduling and EHR interfaces with you to identify which data can sync and which updates staff will enter.' },
  ],
  demo: 'Walk through a sample surgery referral. See what your coordinator reviews, which forms the patient receives and how the law firm sees the confirmed visit.',
}

export const pain: Specialty = {
  slug: 'pain-management',
  label: 'Pain management',
  title: 'Personal Injury Referral Software for Pain Management | Torvana',
  description: 'Coordinate repeat visits for personal injury patients in pain management. Track attorney referrals, reminders, patient replies and lien balances with Torvana.',
  audience: 'pain management practices',
  lead: 'Torvana helps pain management practices follow one attorney referral across multiple visits. Staff can see when a patient last came in, what they said about returning and how much remains on the case balance.',
  example: 'Return visit',
  steps: [
    {
      title: 'Review the last visit',
      detail: 'Open the patient profile to check past appointments and messages. Use the follow-up interval your practice has set for this patient.',
      update: 'Follow-up due · No appointment yet',
    },
    {
      title: 'Send a reminder',
      detail: 'Schedule a reminder by text, email or patient portal. When the patient replies, the front desk can read the conversation before calling.',
      update: 'Patient replied · Requested a morning visit',
    },
    {
      title: 'Confirm the return appointment',
      detail: 'Choose a time with the patient and confirm the visit. The referring attorney can check the appointment status in the firm’s portal.',
      update: 'Return visit confirmed · Friday, 9 AM',
    },
  ],
  section: 'Did the patient reply to the last reminder?',
  rationale: 'A patient may text back about a scheduling conflict while another staff member is working through the recall list. The next person who opens the conversation can see the reply and pick up where the exchange ended.',
  capabilities: [
    { title: 'Plan outreach between visits', body: 'Set a recall schedule for recurring care. Use timed reminders to reach patients who need to arrange another visit.' },
    { title: 'Read the conversation before reaching out', body: 'Review texts, email, portal messages and phone notes together. If a patient asks for a different time, the scheduler can follow up with that request in mind.' },
    { title: 'Track the balance as visits add up', body: 'Review charges by visit alongside payments, adjustments and lien status. When treatment ends, billing staff can find cases still awaiting settlement in the post-treatment queue.' },
  ],
  screenshot: {
    src: '/images/torvana-communications.png', width: 1024, height: 631,
    alt: 'Torvana communications inbox showing a patient’s text replies and an appointment confirmation in one conversation',
  },
  faqs: [
    { q: 'Can Torvana follow one personal injury referral across several pain management visits?', a: 'Yes. Staff can open the patient profile to review the original intake, past appointments, messages and charges. They can use that history to coordinate the next visit with the patient.' },
    { q: 'How does recall differ from an appointment reminder?', a: 'Recall prompts a patient to arrange a follow-up when it is due. An appointment reminder refers to a visit already on the calendar. Torvana supports both through scheduled patient outreach.' },
    { q: 'What can the referring attorney see during ongoing care?', a: 'The firm can check intake progress, appointment confirmation, records requests and lien status for its own referrals. Other firms’ cases stay separate.' },
    { q: 'How can billing staff track a letter of protection across repeat visits?', a: 'Staff can check the letter of protection or lien status alongside charges by visit, payments and adjustments. The case balance shows how much remains outstanding across those visits.' },
    { q: 'Can we find cases that are still unpaid after the last visit?', a: 'Yes. The post-treatment queue shows cases awaiting settlement. Staff can sort by how long each case has been waiting and review its balance, lien and funder before following up.' },
  ],
  demo: 'Follow a patient from a recall reminder to a confirmed return visit. Then see how billing staff review charges across visits and track the remaining balance.',
}
