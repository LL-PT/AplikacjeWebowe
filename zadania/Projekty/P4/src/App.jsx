import { useState } from 'react'
import { Routes, Route, Link, useParams, useNavigate } from 'react-router-dom'
import { wydarzenia } from './wydarzenia.js'

const Miasta = [...new Set(wydarzenia.map(w => w.miasto))]

function App() {
  const [aktywneMiasta, setAktywneMiasta] = useState(Miasta)

  return (
    <>
      
    </>
  )
}

export default App
