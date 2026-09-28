import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.css'

function Galeria() {
  const [count, setCount] = useState(0)


  return (
    <>
    {/* Navbar */}
        <nav class="navbar navbar-expand-lg bg-body-tertiary border-bottom">
            <div class="container"> <a class="navbar-brand fw-bold" href="">Galeria Podróży</a>

            <button class="navbar-toggler" type="button" data-bs-toggle="collapse"><span class="navbar-toggler-icon"></span></button>

            <div class="collapse navbar-collapse" id="">
                <ul class="navbar-nav ms-auto">
                <li class="nav-item"><a class="nav-link active"href="">Galeria</a></li>
                <li class="nav-item"><a class="nav-link" href="">Kategorie</a></li>
                <li class="nav-item"><a class="nav-link" href="">Kontakt</a></li>
                </ul>
            </div>
            </div>
        </nav>





    {/* Stopka*/}
        <footer id="stopka" class="border-top mt-5 py-4">
            <div class="container text-center text-body-secondary">
            <p class="mb-1">Galeria Podróży - Laura Litwin 5P1T</p>
            <p class="mb-0 small">Zdjęcia pobierane z serwisu picsum.photos</p>
            </div>
        </footer>
      </>
  )
}

export default Galeria