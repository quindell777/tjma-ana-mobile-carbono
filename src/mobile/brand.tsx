import { createContext, useContext, useLayoutEffect, type ComponentType } from 'react'

export type MarkProps = { size?: number; pulse?: boolean; className?: string }

/** Cada versão injeta a própria marca (usada como avatar da ANA nas mensagens). */
export const MarkContext = createContext<ComponentType<MarkProps> | null>(null)
export const useMark = () => useContext(MarkContext)

/** Aplica o tema da versão no <html> (tokens, fontes, cor do navegador no celular). */
export function useThemeClass(theme: string, themeColor: string) {
  useLayoutEffect(() => {
    const root = document.documentElement
    root.classList.forEach((c) => c.startsWith('theme-') && root.classList.remove(c))
    root.classList.add(theme)
    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'theme-color'
      document.head.appendChild(meta)
    }
    meta.content = themeColor
  }, [theme, themeColor])
}
