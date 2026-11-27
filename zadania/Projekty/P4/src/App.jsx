import { useState } from 'react'
import { Routes, Route, Link, useParams, useNavigate } from 'react-router-dom'
import { wydarzenia } from './wydarzenia.js'

const Miasta = [...new Set(wydarzenia.map(w => w.miasto))]

function App() {
  const [aktywneMiasta, setAktywneMiasta] = useState(Miasta)

  return (
    <>
      
      <div className="d-flex flex-wrap gap-3 mb-3">
        {Miasta.map(miasto => (
          <div className="form-check form-switch" key={miasto}>
            <input className="form-check-input" type="checkbox" role="switch" id={`miasto-${miasto}`}
              checked={aktywneMiasta.includes(miasto)}
            />
            <label className="form-check-label" htmlFor={`miasto-${miasto}`}>{miasto}</label>
          </div>
        ))}
      </div>

    </>
  )
}

export default App
