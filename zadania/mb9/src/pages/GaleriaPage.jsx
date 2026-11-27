
import { Link } from 'react-router-dom'
import { usezdjecia } from './hooks/usezdjecia.js'
import { usunzdjecie, przelaczulubione } from '../services/zdjecia.js'

function GaleriaPage() {

    const { zdjecia, setzdjecia, isLoading, error } = usezdjecia()
if (isLoading) return <p className="text-muted m- 4">Ładowanie...</p>
if (error) return <div className="alert alert-danger m- 4">{error} </div>

return (
    <>
    <div className="container mt-4">
        <h1>Galeria</h1>
        <ul className="list-group">
        {zdjecia.map(zdjecie => (
            <li key={zdjecie.id} className="d-flex list-group-item justify-content-between">
                <Link to={`/zdjecie/${zdjecie.id}`}>{zdjecie.title}</Link>
            <span>
                <button className="btn btn-sm btn-link" onClick={() => setzdjecia (przelaczulubione (zdjecie.id))}> {zdjecie.favorite?'1': '0'} </button>
                <button className="btn btn-sm btn-outline-danger" onclick={() => setzdjecia (usunzdjecie (zdjecie.id))}>usuń</button>
            </span>
            </li>
        ))}
    </ul>
    </div>
</>
  )
}

export default GaleriaPage