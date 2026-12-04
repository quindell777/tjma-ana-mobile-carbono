/**
 * Paleta de dados — azuis harmônicos (azul profundo → azul-céu → índigo), sem laranja.
 * Validada com o validador do skill dataviz (light, superfície #ffffff), pares adjacentes:
 * CVD ΔE ≥ 18.9, visão normal ΔE ≥ 20.0. Use SEMPRE nesta ordem (a ordem é o mecanismo de segurança).
 * O 3º tom (índigo) só pode ficar adjacente ao azul-céu — nunca vizinho do azul profundo.
 * O azul-céu fica < 3:1 de contraste → todo gráfico tem legenda/rótulos + visão em tabela.
 */
export const series = {
  blue: '#5a34cc',
  sky: '#1fbfd6',
  indigo: '#d94fa6',
} as const

/** Rampa sequencial (azul, claro → escuro). */
export const blueRamp = [
  '#e5defd', '#d4c8fc', '#c0aff9', '#a993f6', '#9076f1', '#7b5cea', '#6a45e3', '#5f3ad4', '#5530c0', '#4a29a8', '#3c238d', '#2c1c67', '#1b1535',
]

/** Passos ordinais (funil): o mais claro ainda passa 2:1 contra o branco. */
export const ordinalBlue = ['#a993f6', '#6a45e3', '#4a29a8', '#1b1535']

export const status = {
  good: '#1aa04f',
  /** Atenção em azul-céu (sem laranja/amarelo na interface) — distinto do verde e do vermelho. */
  warning: '#1fbfd6',
  critical: '#dc3c3d',
} as const

export const ink = {
  primary: '#16141f',
  secondary: '#5f6873',
  grid: '#ececec',
  baseline: '#c2c2c2',
  deltaGood: '#137a3c',
  deltaBad: '#c22f30',
  neutral: '#b7bac2',
  deEmphasis: '#c4c7ce',
  /** Linha do gráfico no cartão de destaque (azul-escuro da marca). */
  hero: '#4a29a8',
}

export function sequential(v: number, max: number) {
  if (max <= 0) return blueRamp[0]
  return blueRamp[Math.round((v / max) * (blueRamp.length - 1))]
}

/** Texto dentro de um preenchimento: branco ou quase-preto pela luminância. */
export function inkOn(hex: string) {
  const n = parseInt(hex.slice(1), 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return L > 0.36 ? '#0b0b0b' : '#ffffff'
}
