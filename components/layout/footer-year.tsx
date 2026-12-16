"use client"

import { useSyncExternalStore } from "react"

const subscribe = () => () => {}

/** Static site: renders the build year, then the visitor's current year once hydrated. */
export function FooterYear() {
  const year = useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => Number(process.env.NEXT_PUBLIC_BUILD_YEAR))
  return <>{year}</>
}
