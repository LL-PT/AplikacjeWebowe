import { useState } from 'react'
import { Routes, Route, Link, useParams, useNavigate } from 'react-router-dom'
import { wydarzenia } from './wydarzenia.js'

const Miasta = [...new Set(wydarzenia.map(w => w.miasto))]

function App() {
  const [aktywneMiasta, setAktywneMiasta] = useState(Miasta)

  function przelaczMiasto(miasto) {
      setAktywneMiasta(aktywne =>
        aktywne.includes(miasto) ? aktywne.filter(m => m !== miasto) : [...aktywne, miasto])
  }
  
  const widoczne = wydarzenia.filter(w => aktywneMiasta.includes(w.miasto))
  
  return (
    <>
    <div className="container mt-4">
      <h1>Wydarzenia i koncerty</h1>

      <div className="d-flex flex-wrap gap-3 mb-3">
        {Miasta.map(miasto => (
          <div className="form-check form-switch" key={miasto}>
            <input className="form-check-input" type="checkbox" role="switch" id={`miasto-${miasto}`}
              checked={aktywneMiasta.includes(miasto)} onChange={() => przelaczMiasto(miasto)}
            />
            <label className="form-check-label" htmlFor={`miasto-${miasto}`}>{miasto}</label>
          </div>
        ))}
      </div>
      
      {widoczne.length === 0 && (<div className="alert alert-secondary">Brak wydarzeń dla wybranych miast</div>)}

    </div>
    </>
  )
}

export default App