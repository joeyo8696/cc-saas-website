'use client'

import { useEffect, useRef, type ComponentPropsWithoutRef } from 'react'
import { trackDemoLead, trackEvent } from '@/lib/analytics'

const zoom = 'https://scheduler.zoom.us'
// Keep opaque booking IDs in memory only. Never send Zoom payloads to analytics.
const seen = new Set<string>()

type Props = Omit<ComponentPropsWithoutRef<'iframe'>, 'src'> & {
  src: string
  product: 'case_compass' | 'torvana' | 'dwellex'
  placement?: string
}

export default function SchedulerFrame({ src, product, placement, ...props }: Props) {
  const frame = useRef<HTMLIFrameElement>(null)
  const opened = useRef(false)
  const url = new URL(src)
  url.searchParams.set('origin', 'https://www.casecompass.io')

  useEffect(() => {
    const params = { product, cta_location: placement, method: 'zoom' }
    if (!opened.current) {
      opened.current = true
      trackEvent('demo_open', params)
    }
    function onMessage(event: MessageEvent) {
      if (event.origin !== zoom || !event.source || event.source !== frame.current?.contentWindow) return
      if (event.data?.type !== 'bookingForm') return
      const id = event.data.payload?.scheduledEventId
      if (typeof id !== 'string' || !id.trim() || seen.has(id)) return
      seen.add(id)
      trackDemoLead()
      trackEvent('demo_booked', params)
      if (product === 'dwellex') trackEvent('dwellex_demo_submit', params)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [product, placement])

  return <iframe {...props} ref={frame} src={url.toString()} />
}
