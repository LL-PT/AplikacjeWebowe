import { useState} from 'react'
import { Routes, Route } from 'react-router-dom'
import GaleriaPage from './pages/GaleriaPage.jsx'
import ONasPage from './pages/ONasPage.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
        <Route path="/" element={<GaleriaPage />} />
        <Route path="/o-nas" element={<ONasPage />} />
    </Routes>
    </>
  )
}

export default App
