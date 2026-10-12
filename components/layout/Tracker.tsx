'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
let landed = false
let last = ''
// First-party page views, no cookies or storage. See app/api/track/route.ts.
export function Tracker() {
  const path = usePathname()
  useEffect(() => {
    // `last` also absorbs React's dev double-run of effects.
    if (path.startsWith('/acesso') || path === last) return
    last = path
    const landing = !landed
    landed = true
    navigator.sendBeacon?.(
      '/api/track',
      JSON.stringify({
        path,
        landing,
        ref: landing ? document.referrer : '',
        utm: new URLSearchParams(location.search).get('utm_source') || '',
      }),
    )
  }, [path])
  return null
}
