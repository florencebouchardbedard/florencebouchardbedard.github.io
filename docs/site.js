"use strict";

const vues = [...document.querySelectorAll("main > .vue")];
const onglets = document.querySelectorAll("nav a");
const selection = document.querySelector("#selection");
const galerie = selection.querySelector(".page");
const vignettes = [...galerie.querySelectorAll(".serie a")];
const legende = document.querySelector("#legende");
const entete = document.querySelector("header");
const titreSite = document.title;
const tactile = matchMedia("(hover: none), (pointer: coarse)");
const mouvementReduit = matchMedia("(prefers-reduced-motion: reduce)");
let active;
let position = 0;

function titre(vue) {
  return vue.querySelector(".titre")?.textContent.trim() || vue.getAttribute("aria-label");
}

// Chaque image de la sélection désigne un projet par son lien.
for (const lien of vignettes) {
  const projet = document.getElementById(lien.hash.slice(1));
  const nom = titre(projet);
  lien.dataset.projet = nom;
  lien.setAttribute("aria-label", nom + ". " + lien.querySelector("img").alt);
  for (const evenement of ["mouseenter", "mouseleave", "focus", "blur"]) {
    lien.addEventListener(evenement, () => requestAnimationFrame(actualiserLegende));
  }
}

function actualiserLegende() {
  if (active !== selection) return;
  let lien = galerie.querySelector(".serie a:focus-visible");
  if (!lien && tactile.matches) {
    // Sur écran tactile, suivre la photo la plus proche du centre de l’écran.
    let minimum = Infinity;
    for (const photo of vignettes) {
      const cadre = photo.getBoundingClientRect();
      const distance = Math.abs(cadre.top + cadre.height / 2 - galerie.clientHeight / 2);
      if (distance < minimum) {
        minimum = distance;
        lien = photo;
      }
    }
  }
  lien ??= galerie.querySelector(".serie a:hover");
  if (lien && legende.textContent !== lien.dataset.projet) legende.textContent = lien.dataset.projet;
  legende.classList.toggle("visible", Boolean(lien));
}

galerie.addEventListener("scroll", actualiserLegende, { passive: true });
tactile.addEventListener("change", actualiserLegende);

// Les informations restent à gauche sur ordinateur. Sur mobile, la première
// photo et les informations se partagent l’espace jusqu’au premier défilement.
function preparerProjet(projet) {
  const page = projet.querySelector(".page");
  const fiche = projet.querySelector(".fiche");
  const credits = fiche.querySelector(".credits");
  const photo = page.querySelector("img");
  const mode = getComputedStyle(fiche).getPropertyValue("--presentation").trim();
  credits.hidden = Boolean(mode) && page.scrollTop > 12;
  photo.style.removeProperty("transform");
  if (mode !== "dessous" || credits.hidden) return;

  const cadre = photo.getBoundingClientRect();
  const debut = entete.getBoundingClientRect().bottom + 6;
  const fin = fiche.getBoundingClientRect().top - 6;
  const echelle = Math.max(0.16, Math.min(1, (fin - debut) / cadre.height));
  const decalage = (debut + fin - cadre.top - cadre.bottom) / 2 - page.scrollTop;
  photo.style.transform = "translateY(" + decalage + "px) scale(" + echelle + ")";
}

for (const projet of document.querySelectorAll(".projet")) {
  const page = projet.querySelector(".page");
  const fiche = projet.querySelector(".fiche");
  const credits = fiche.querySelector(".credits");
  page.addEventListener(
    "scroll",
    () => {
      if (active !== projet || !getComputedStyle(fiche).getPropertyValue("--presentation").trim())
        return;
      if (page.scrollTop > 12) credits.hidden = true;
      else if (credits.hidden) preparerProjet(projet);
    },
    { passive: true },
  );
}

function ajuster() {
  if (active === selection) actualiserLegende();
  else if (active.matches(".projet")) preparerProjet(active);
  else if (active.id === "a-propos") {
    const page = active.querySelector(".page");
    const hauteur = page.querySelector(".colonne").offsetHeight;
    page.querySelector(".retour").hidden = page.clientWidth > 660 || hauteur < page.clientHeight * 1.15;
  }
}

function afficher(hash, accueil = false) {
  const precedente = active;
  if (precedente === selection) position = galerie.scrollTop;
  active = vues.find((vue) => "#" + vue.id === hash) || selection;
  for (const vue of vues) vue.hidden = vue !== active;

  const page = active.querySelector(".page");
  const retourProjet = precedente?.matches(".projet") && active === selection && !accueil;
  page.scrollTop = retourProjet ? position : 0;
  if (active.matches(".projet")) active.querySelector(".credits").scrollTop = 0;

  const onglet = active.matches(".projet") ? "#selection" : "#" + active.id;
  for (const lien of onglets) {
    if (active !== selection && lien.hash === onglet) lien.setAttribute("aria-current", "page");
    else lien.removeAttribute("aria-current");
  }
  document.title = active === selection ? titreSite : titre(active) + " | " + titreSite;
  ajuster();
  if (precedente) page.focus({ preventScroll: true });

  const transitionTexte = [precedente, active].some((vue) => vue?.matches("#a-propos, #contact"));
  if (precedente && precedente !== active && transitionTexte && !mouvementReduit.matches) {
    for (const bloc of active.children) {
      if (bloc.animate) bloc.animate([{ opacity: 0 }, {}], { duration: 240, easing: "ease-out" });
    }
  }
}

document.addEventListener("click", (evenement) => {
  const lien = evenement.target.closest('a[href^="#"]');
  if (!lien || evenement.ctrlKey || evenement.metaKey || evenement.shiftKey || evenement.altKey) return;
  evenement.preventDefault();
  if (lien.matches(".retour")) {
    const page = lien.closest(".page");
    page.scrollTop = 0;
    page.focus({ preventScroll: true });
    ajuster();
    return;
  }
  if (location.hash !== lien.hash) {
    try {
      history.pushState(null, "", lien.hash);
    } catch (erreur) {
      // Certains navigateurs limitent pushState pour les fichiers locaux.
      if (erreur.name !== "SecurityError") throw erreur;
      location.hash = lien.hash;
      return;
    }
  }
  afficher(lien.hash, lien.hasAttribute("data-accueil"));
});

// Transmettre le défilement quand le pointeur se trouve sur le texte fixe.
document.addEventListener(
  "wheel",
  (evenement) => {
    if (evenement.ctrlKey || evenement.defaultPrevented || evenement.target.closest(".page")) return;
    const credits = evenement.target.closest(".credits");
    if (credits && credits.scrollHeight > credits.clientHeight) return;
    const page = active.querySelector(".page");
    if (evenement.deltaY) {
      evenement.preventDefault();
      const unite = evenement.deltaMode === 1 ? 16 : evenement.deltaMode === 2 ? page.clientHeight : 1;
      page.scrollTop += evenement.deltaY * unite;
    }
  },
  { passive: false },
);

history.scrollRestoration = "manual";
window.addEventListener("hashchange", () => afficher(location.hash));
document.body.classList.add("interactif");
afficher(location.hash);
new ResizeObserver(ajuster).observe(document.body);
