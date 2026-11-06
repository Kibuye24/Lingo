import { useEffect } from 'react'

/**
 * White-surface pages (Home, Study, Speak, modules). Rather than painting a background layer inside the
 * (animated) page, flag the document so the body and app shell switch to white.
 */
export function useWhiteSurface() {
  useEffect(() => {
    const root = document.documentElement
    root.dataset.surface = 'white'
    return () => {
      delete root.dataset.surface
    }
  }, [])
}
