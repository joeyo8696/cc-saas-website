'use client'

import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { X } from 'lucide-react'
import Nav from '@/components/nav/Nav'
import Footer from '@/components/Footer'
import SchedulerFrame from '@/components/analytics/SchedulerFrame'
import { captureAttribution, readAttribution, trackEvent } from '@/lib/analytics'
import './dwellex.css'

const DWELLEX_SCHEDULER_SRC =
  'https://scheduler.zoom.us/case-compass/dwellex-demo?embed=true'

type Placement = 'hero' | 'pricing' | 'pm_section' | 'footer_cta' | 'nav' | 'mobile_nav' | 'footer'

type Props = {
  children: (openScheduler: (placement: Placement) => void) => ReactNode
}

export default function DwellexShell({ children }: Props) {
  const [schedulerOpen, setSchedulerOpen] = useState(false)
  const [schedulerSource, setSchedulerSource] = useState('dwellex')

  useEffect(() => {
    captureAttribution()
  }, [])

  useEffect(() => {
    if (!schedulerOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSchedulerOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [schedulerOpen])

  const schedulerSrc = useMemo(() => {
    const url = new URL(DWELLEX_SCHEDULER_SRC)
    if (typeof window !== 'undefined') {
      const attr = readAttribution()
      for (const [key, value] of Object.entries(attr)) {
        url.searchParams.set(key, value)
      }
    }
    url.searchParams.set('source', schedulerSource)
    return url.toString()
  }, [schedulerSource])

  const openScheduler = (ctaLocation: Placement) => {
    const source = ctaLocation === 'pm_section' ? 'pm-section' : ctaLocation
    setSchedulerSource(source)
    setSchedulerOpen(true)
    trackEvent('dwellex_demo_click', { cta_location: ctaLocation })
    if (ctaLocation === 'pm_section') trackEvent('pm_section_cta_click')
  }

  return (
    <>
      <div style={{ position: 'sticky', top: 0, zIndex: 200 }}>
        <Nav onDemo={openScheduler} />
      </div>
      <div className="dw">
        <main id="main">
          {children(openScheduler)}
        </main>
      </div>
      <Footer onDemo={() => openScheduler('footer')} />

      {schedulerOpen && (
        <div
          className="dw-scheduler-backdrop"
          onClick={() => setSchedulerOpen(false)}
          role="presentation"
        >
          <div
            className="dw-scheduler-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dw-scheduler-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="dw-scheduler-header">
              <h2 id="dw-scheduler-title">Book your Dwellex demo</h2>
              <button
                type="button"
                className="dw-scheduler-close"
                onClick={() => setSchedulerOpen(false)}
                aria-label="Close scheduler"
              >
                <X size={18} />
              </button>
            </div>
            <SchedulerFrame
              product="dwellex"
              placement={schedulerSource}
              src={schedulerSrc}
              title="Schedule a Dwellex demo with Case Compass"
              className="dw-scheduler-frame"
              allow="camera; microphone; fullscreen"
              loading="lazy"
            />
          </div>
        </div>
      )}
    </>
  )
}
