const WSZYSTKIE_KATEGORIE = ["Gory", "Morze", "Miasto"];

const paskKategorii = document.querySelector("#kategorie");
const panelFiltrow = document.querySelector("#panelFiltrow");

function odswiez() {
  const karty = galeria.querySelectorAll(":scope > [data-kategoria]");
  let widoczne = 0;

  karty.forEach(karta => {
    const pasuje = aktywneKategorie.has(karta.dataset.kategoria);
    karta.hidden = !pasuje;
    if (pasuje){ widoczne++;}
  });

  brakWynikow.hidden = widoczne > 0;
  synchronizujKontrolki();
}

function synchronizujKontrolki() {
  paskKategorii.querySelectorAll("button").forEach(przycisk => {
    const kat = przycisk.dataset.kategoria;
    const powinienBycAktywny = kat === "wszystkie"
        ? aktywneKategorie.size === WSZYSTKIE_KATEGORIE.length
        : aktywneKategorie.size === 1 && aktywneKategorie.has(kat);

    przycisk.classList.toggle("active", powinienBycAktywny);
    przycisk.setAttribute("aria-pressed", String(powinienBycAktywny));
  });
  for (const [id, kategoria] of Object.entries(CHECKBOX_KATEGORIA)) {
    document.querySelector(`#${id}`).checked = aktywneKategorie.has(kategoria);
  }
}

paskKategorii.addEventListener("click", event => {
  const przycisk = event.target.closest("button");
  if (!przycisk){ return;}
  const kat = przycisk.dataset.kategoria;
  ustawFiltr(kat === "wszystkie" ? new Set(WSZYSTKIE_KATEGORIE) : new Set([kat]));
});

panelFiltrow.addEventListener("change", event => {
  if(!event.target.matches('input[type="checkbox"]')){ return;}
  const kategoria = CHECKBOX_KATEGORIA[event.target.id];
  
  if(!kategoria){ return;}
  const nowyZbior = new Set(aktywneKategorie);

  if (event.target.checked) {nowyZbior.add(kategoria);}
  else {nowyZbior.delete(kategoria);}

  ustawFiltr(nowyZbior);
});