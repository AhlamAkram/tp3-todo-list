// TP3 · Partie B : la liste de tâches

// Étape 6 : Récupérer le nom d'utilisateur depuis l'URL et accueillir
const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get("username");

if (!username) {
  window.location.href = "login.html";
}

const bienvenue = document.querySelector("#bienvenue");
const formTache = document.querySelector("#form-tache");
const nouvelleTacheInput = document.querySelector("#nouvelle-tache");
const message = document.querySelector("#message");
const chargement = document.querySelector("#chargement");
const liste = document.querySelector("#liste");
const compteur = document.querySelector("#compteur");
const boutonsFiltre = document.querySelectorAll(".filtre");

if (bienvenue && username) {
  bienvenue.textContent = `Bienvenue, ${username} !`;
}

// Étape 7 : Charger les tâches avec fetch
let taches = [];
let filtreActif = "toutes";
let timeoutMessage = null;

function afficherMessage(texte, estErreur = false) {
  message.textContent = texte;
  message.classList.toggle("erreur", estErreur);

  if (timeoutMessage) {
    clearTimeout(timeoutMessage);
  }

  if (texte) {
    timeoutMessage = setTimeout(() => {
      message.textContent = "";
      message.classList.remove("erreur");
    }, 2000);
  }
}

async function chargerTaches() {
  try {
    const reponse = await fetch("data/taches.json");
    if (!reponse.ok) {
      throw new Error("Erreur lors du chargement des tâches.");
    }
    taches = await reponse.json();
    afficherTaches();
  } catch (erreur) {
    afficherMessage("Impossible de charger les tâches.", true);
  } finally {
    chargement.hidden = true;
  }
}

// Étape 11 : Compter les tâches terminées avec reduce
function mettreAJourCompteur() {
  const nbTerminees = taches.reduce(
    (total, t) => (t.terminee ? total + 1 : total),
    0
  );
  compteur.textContent = `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;
}

// Étape 8 & Étape 12 : Afficher et filtrer les tâches
function afficherTaches() {
  liste.innerHTML = "";

  const tachesAffichees = taches.filter((tache) => {
    if (filtreActif === "afaire") return !tache.terminee;
    if (filtreActif === "terminees") return tache.terminee;
    return true;
  });

  tachesAffichees.forEach((tache) => {
    const indexReel = taches.indexOf(tache);

    const li = document.createElement("li");
    if (tache.terminee) {
      li.classList.add("terminee");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tache.terminee;
    checkbox.dataset.index = indexReel;

    const span = document.createElement("span");
    span.textContent = tache.texte;

    li.appendChild(checkbox);
    li.appendChild(span);
    liste.appendChild(li);
  });

  mettreAJourCompteur();
}

// Étape 9 : Ajouter une tâche (avec find et toUpperCase)
formTache.addEventListener("submit", (e) => {
  e.preventDefault();

  const texte = nouvelleTacheInput.value.trim();
  if (texte === "") return;

  const tacheExistante = taches.find(
    (t) => t.texte.toUpperCase() === texte.toUpperCase()
  );

  if (tacheExistante) {
    afficherMessage("Cette tâche existe déjà.", true);
    return;
  }

  taches.push({
    texte,
    terminee: false
  });

  nouvelleTacheInput.value = "";
  afficherTaches();
  afficherMessage("Tâche ajoutée", false);
});

// Étape 10 : Cocher / décocher une tâche par délégation d'événement
liste.addEventListener("change", (e) => {
  if (e.target.matches('input[type="checkbox"]')) {
    const index = Number(e.target.dataset.index);
    if (!Number.isNaN(index) && taches[index]) {
      taches[index].terminee = e.target.checked;
      afficherTaches();
    }
  }
});

// Étape 12 : Filtrer les tâches au clic sur les boutons .filtre
boutonsFiltre.forEach((bouton) => {
  bouton.addEventListener("click", () => {
    filtreActif = bouton.dataset.filtre;

    boutonsFiltre.forEach((b) => b.classList.remove("actif"));
    bouton.classList.add("actif");

    afficherTaches();
  });
});

// Lancement au chargement de la page
chargerTaches();
```[cite: 6, 8, 9, 10, 11, 18, 19]

Avez-vous d'autres fichiers à me montrer (comme `login.html` ou `todo.html`) pour que je vérifie tout ensemble ?
