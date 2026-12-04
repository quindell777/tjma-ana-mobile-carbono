import { BrowserRouter, Routes } from 'react-router-dom'
import { routesM7 } from '@/mobile/m7-carbono/routes'

/** Sistema ANA — versão mobile "Carbono". O login é a página inicial. */
export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>{routesM7}</Routes>
    </BrowserRouter>
  )
}
