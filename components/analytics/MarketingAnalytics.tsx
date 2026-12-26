'use client'

import { useSyncExternalStore } from 'react'
import { GoogleAnalytics } from '@next/third-parties/google'

const subscribe = () => () => {}
const onMarketingSite = () => window.location.hostname === 'www.casecompass.io'

export default function MarketingAnalytics({ gaId }: { gaId: string }) {
  const enabled = useSyncExternalStore(subscribe, onMarketingSite, () => false)
  return enabled ? <GoogleAnalytics gaId={gaId} /> : null
}
