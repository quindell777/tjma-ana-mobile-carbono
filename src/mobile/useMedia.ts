import { useSyncExternalStore } from 'react'

/** Verdadeiro quando a media query casa (atualiza ao redimensionar). */
export function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query)
      m.addEventListener('change', cb)
      return () => m.removeEventListener('change', cb)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

/** Tablet e computador: a partir de 768px a versão troca o esqueleto de celular pelo de abas. */
export const useWide = () => useMedia('(min-width: 768px)')
