import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.css'

function Zdj({zdjecie}) {
  const [count, setCount] = useState(0)


  return (
    <>
        <div class="col-12 col-md-6 col-lg-4">
        <div class="card h-100 shadow-sm">
          <img src={zdjecie.zdjecie} class="card-img-top" alt={zdjecie.alt}/> 
            <div class="card-body d-flex flex-column" data-kategoria={zdjecie.kategoria}>
                <h3 class="card-title h5">{zdjecie.tytul}</h3>
                <p><span class="badge text-bg-success">{zdjecie.kategoria}</span></p>
                <p class="card-text text-body-secondary">{zdjecie.opis}</p>
                
                <button type="button" class="btn btn-outline-primary mt-auto"data-bs-toggle="modal" data-bs-target={`#${zdjecie.modal}`}>Powiększ</button>
            </div>
        </div>
      </div>

    </>
  )
}

export default Zdj