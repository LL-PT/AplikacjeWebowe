import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.css'
import Zdj from'./components/zdj.jsx'
import zdjecia from './assets/zdjecia.json'

function Galeria() {
  const [count, setCount] = useState(0)


  return (
    <>
    {/* Navbar */}
        <nav class="navbar navbar-expand-lg bg-body-tertiary border-bottom">
            <div class="container"> <a class="navbar-brand fw-bold" href="#">Galeria Podróży</a>

            <button class="navbar-toggler" type="button" data-bs-toggle="collapse"><span class="navbar-toggler-icon"></span></button>

            <div class="collapse navbar-collapse" id="#menuGlowne">
                <ul class="navbar-nav ms-auto">
                <li class="nav-item"><a class="nav-link active" href="#galeria">Galeria</a></li>
                <li class="nav-item"><a class="nav-link" href="#kategorie">Kategorie</a></li>
                <li class="nav-item"><a class="nav-link" href="#stopka">Kontakt</a></li>
                </ul>
            </div>
            </div>
        </nav>
    {/* Naglowek */}
        <header class="container py-4 py-lg-5">
            <div class="row align-items-center g-3">
            <div class="col-12 col-lg-8">
                <h1 class="mb-2">Galeria zdjęć</h1>
                <p class=" text-body-secondary mb-0"> Zdjęcia z wypraw w góry, nad morze i po mieście. Wybierz kategorię, żeby zawęzić widok — albo powiększ zdjęcie, które Ci się spodoba.</p>
            </div>
            
            <div class="col-12 col-lg-4">
                <div class="d-flex flex-wrap gap-2 justify-content-lg-end">
                    <button type="button" class="btn btn-outline-secondary" id="sortujBtn">Sortuj A → Z</button>
                    <button type="button" class="btn btn-outline-secondary" data-bs-toggle="offcanvas" data-bs-target="#panelFiltrow" aria-controls="panelFiltrow">Filtry</button>
                    <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#dodajZdjecie">Dodaj zdjęcie</button>
                </div>
            </div>
            
            </div>
        </header>

    {/* main */}
    <main class="container">
    {/*Kategorie*/}
    <div id="kategorie" class="d-flex flex-wrap gap-2 mb-4">
      <button type="button" class="btn btn-outline-primary active" aria-pressed="true" data-kategoria="wszystkie">Wszystkie</button>
      <button type="button" class="btn btn-outline-primary" data-kategoria="Gory">Góry</button>
      <button type="button" class="btn btn-outline-primary" data-kategoria="Morze">Morze</button>
      <button type="button" class="btn btn-outline-primary" data-kategoria="Miasto">Miasto</button>
    </div>

    <div id="brakWynikow" class="alert alert-warning" hidden>Nie znaleziono zdjęć w tej kategorii.</div>

    {/* Galeria*/}
      <div id="galeria" className="row g-4">
        {zdjecia.map((zdjecie) => (
          <Zdj key={zdjecie.id} zdjecie={zdjecie}/>
        ))}
      </div>

    </main>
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