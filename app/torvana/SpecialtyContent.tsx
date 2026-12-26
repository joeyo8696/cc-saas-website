'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowDown, ArrowUpRight, CheckCircle2, ChevronRight, Plus } from 'lucide-react'
import Nav from '@/components/nav/Nav'
import Footer from '@/components/Footer'
import DemoModal from '@/components/DemoModal'
import type { Specialty } from './specialties'
import s from './specialty.module.css'

type Props = { guide: Specialty; other: Pick<Specialty, 'slug' | 'audience'> }

export default function SpecialtyContent({ guide, other }: Props) {
  const [open, setOpen] = useState(false)
  const [stage, setStage] = useState(0)
  const book = () => setOpen(true)
  const demoButton = (
    <button className={s.book} onClick={book}>
      Book a Torvana demo <ArrowUpRight size={18} aria-hidden />
    </button>
  )

  return (
    <>
      <Nav onTorvanaDemo={book} />
      <main id="main" className={s.page}>
        <div className={s.hero}>
          <div className={s.wrap}>
            <nav aria-label="Breadcrumb" className={s.crumb}>
              <Link href="/">Case Compass</Link><ChevronRight size={14} aria-hidden />
              <Link href="/torvana">Torvana</Link><ChevronRight size={14} aria-hidden />
              <span aria-current="page">{guide.label}</span>
            </nav>
            <div className={s.split}>
              <div>
                <h1>Personal injury referral software <em>for {guide.audience}</em></h1>
                <p className={s.lead}>{guide.lead}</p>
                <div className={s.actions}>
                  {demoButton}
                  <a href="#workflow">See the workflow <ArrowDown size={16} aria-hidden /></a>
                </div>
              </div>
              <section className={s.example} aria-label="Example referral">
                <div className={s.bar}><strong>{guide.example}</strong><span>Example</span></div>
                {guide.steps.map(({ title, detail }, i) => (
                  <button key={title} aria-pressed={stage === i} onClick={() => setStage(i)}>
                    <span className={s.number}>{i + 1}</span>
                    <span><strong>{title}</strong>{detail}</span>
                  </button>
                ))}
                <div className={s.status} role="status">
                  <CheckCircle2 size={18} aria-hidden />{guide.steps[stage].update}
                </div>
              </section>
            </div>
          </div>
        </div>
        <section className={s.wrap} id="workflow">
          <div className={s.split}>
            <div>
              <h2>{guide.section}</h2>
              <p>{guide.rationale}</p>
              {guide.capabilities.map(({ title, body }) => (
                <div key={title} className={s.feature}><h3>{title}</h3><p>{body}</p></div>
              ))}
            </div>
            <a className={s.screen} href={guide.screenshot.src} target="_blank" rel="noopener">
              <Image {...guide.screenshot} alt={guide.screenshot.alt} sizes="(max-width: 900px) 90vw, 570px" />
              View full size <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        </section>
        <section className={s.faq}>
          <div className={s.wrap}>
            <h2>Questions from {guide.audience}</h2>
            {guide.faqs.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}<Plus size={20} aria-hidden /></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className={s.end}>
          <h2>See Torvana in action</h2>
          <p>{guide.demo}</p>
          {demoButton}
          <div className={s.actions}>
            <Link href="/torvana">Torvana overview</Link>
            <Link href={'/torvana/' + other.slug}>Torvana for {other.audience}</Link>
          </div>
        </section>
      </main>
      <Footer onTorvanaDemo={book} />
      <DemoModal product="torvana" isOpen={open} onClose={() => setOpen(false)} />
    </>
  )
}
