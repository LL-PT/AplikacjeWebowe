import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.css'

function zdj() {
  const [count, setCount] = useState(0)


  return (
    <>
        <div class="col-12 col-md-6 col-lg-4">
        <div class="card h-100 shadow-sm">
          <img src="" class="card-img-top" alt=""/> 
            <div class="card-body d-flex flex-column">
                <h3 class="card-title h5"></h3>
                <p><span class="badge text-bg-success"></span></p>
                <p class="card-text text-body-secondary"></p>
                
                <button type="button" class="btn btn-outline-primary mt-auto"data-bs-toggle="modal" data-bs-target="#zdjecie1">Powiększ</button>
            </div>
        </div>
      </div>

    </>
  )
}

export default zdj