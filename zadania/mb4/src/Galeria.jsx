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
    {/* dodawania zdjecia */}

    <div class="modal fade" id="dodajZdjecie" tabindex="-1" aria-labelledby="dodajZdjecieLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="modal-title h5" id="dodajZdjecieLabel">Dodaj zdjęcie</h2>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Zamknij"></button>
        </div>
        <div class="modal-body">
          <form id="formDodajZdjecie" novalidate>
            <div class="row g-3">
              <div class="col-md-6">
                <label for="tytul" class="form-label">Tytuł</label>
                <input type="text" class="form-control" id="tytul" value=""/>

                <div class="invalid-feedback">Podaj tytuł zdjęcia — minimum 3 znaki</div>
              </div>

              <div class="col-md-6">
                <label for="kategoria" class="form-label">Kategoria</label>
                <select class="form-select" id="kategoria">
                  <option value="" selected>Wybierz kategorie</option>
                  <option value="Gory">Góry</option>
                  <option value="Morze">Morze</option>
                  <option value="Miasto">Miasto</option>
                </select>

                <div class="invalid-feedback">Wybierz kategorie zdjęcia</div>
              </div>

              <div class="col-12">
                <label for="plik" class="form-label">Plik ze zdjęciem</label>
                <input type="file" class="form-control" id="plik" accept="image/*"/>

                <div class="form-text">JPG lub PNG, maksymalnie 5mb</div>
              </div>

              <div class="col-12">
                <label for="opis" class="form-label">Opis</label>
                <textarea class="form-control" id="opis" rows="3"></textarea>

                <div class="form-text">Jedno/dwa zdania: gdzie i kiedy powstało zdjęcie</div>
              </div>

              <div class="col-12">
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="zgoda"/>
                  <label class="form-check-label" for="zgoda">Zgadzam się na publikację zdjęcia w galeri</label>

                  <div class="invalid-feedback">Musisz wyrazić zgodę, żeby dodać zdjęcie</div>
                </div>
              </div>
              <div class="col-12">
                <div id="dodajZdjecieSukces" class="alert alert-success mb-0" hidden>Zdjecie zostało dodane</div>
              </div>
            </div>
          </form>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Anuluj</button>
          <button type="submit" class="btn btn-primary" form="formDodajZdjecie">Zapisz</button>
        </div>
      </div>
    </div>
  </div>

    {/* Stopka*/}
        <footer id="stopka" class="border-top mt-5 py-4">
            <div class="container text-center text-body-secondary">
            <p class="mb-1">Galeria Podróży - Laura Litwin 5P1T</p>
            <p class="mb-0 small">Zdjęcia pobierane z serwisu picsum.photos</p>
            </div>
        </footer>
        <script src="galeria.js"></script>
      </>
  )
}

export default Galeria