import { useState } from 'react'
import { przepisyStartowe } from './przepisy.js'

function App() {
  const [przepisy, setPrzepisy] = useState(przepisyStartowe)
  const [rosnaco, setRosnaco] = useState(true)

  const posortowane = [...przepisy].sort((a, b) =>rosnaco ? a.czas - b.czas : b.czas - a.czas)
  return (
    <>
      

    </>
  )
}

export default App
