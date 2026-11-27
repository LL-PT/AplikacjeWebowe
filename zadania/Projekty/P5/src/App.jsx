import { useState, useRef } from 'react'
import { zdjeciaStartowe } from './zdjecia.js'

const nazwy_kat = { 1: 'Kwiaty', 2: 'Zwierzęta', 3: 'Samochody' }
const Kategorie = [1, 2, 3]

function App() {
    const [zdjecia, setZdjecia] = useState(zdjeciaStartowe)
    const [aktywneKategorie, setAktywneKategorie] = useState(Kategorie)


    const widoczne = zdjecia.filter(z => aktywneKategorie.includes(z.category))

  function pobierz(id) {setZdjecia(zdjecia.map(z => (z.id === id ? { ...z, downloads: z.downloads + 1 } : z)))}
  return (
    <>
      <div className="row g-3">
        {widoczne.map(zdjecie => (
          <div key={zdjecie.id} className="col-12 col-sm-6 col-md-4">
            <img src={zdjecie.filename} alt={zdjecie.alt} className="img-fluid rounded" />
            <h4 className="h6 mt-2">Pobrań: {zdjecie.downloads}</h4>
            <button type="button" className="btn btn-success btn-sm" onClick={()=>pobierz(zdjecie.id)}>Pobierz</button>
          </div>
        ))}
      </div>
    </>
  )
}

export default App
