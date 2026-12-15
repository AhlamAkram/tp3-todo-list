// TP3 · Partie A : la page de connexion

// Étape 1 : Sélection des éléments du DOM et déclaration des constantes
const formulaire = document.querySelector("#formulaire");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const erreurPassword = document.querySelector("#erreur-password");
const bouton = document.querySelector("#bouton");
const message = document.querySelector("#message");

const MOT_DE_PASSE = "javascript2026";
const longueurValide = (password) => password.length >= 8;

// Étape 2 : Validation du mot de passe en direct pendant la saisie
passwordInput.addEventListener("input", () => {
  if (!longueurValide(passwordInput.value)) {
    erreurPassword.textContent = "Le mot de passe doit contenir au moins 8 caractères.";
  } else {
    erreurPassword.textContent = "";
  }
});

// Étape 3 : Vérifier la saisie avec throw
function verifierSaisie(username, password) {
  if (username.trim() === "" || password.trim() === "") {
    throw new Error("Veuillez remplir tous les champs.");
  }
  if (!longueurValide(password)) {
    throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
  }
}

// Étape 4 : Simuler le serveur avec une Promise (délai de 1,5 seconde)
function verifierConnexion(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (password === MOT_DE_PASSE) {
        resolve({ username });
      } else {
        reject(new Error("Nom d'utilisateur ou mot de passe incorrect."));
      }
    }, 1500);
  });
}

// Étape 5 : Connexion avec async / await et gestion des erreurs
formulaire.addEventListener("submit", async (e) => {
  e.preventDefault();
  message.textContent = "";

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  try {
    verifierSaisie(username, password);

    bouton.disabled = true;
    bouton.textContent = "Connexion...";

    await verifierConnexion(username, password);

    window.location.href = `todo.html?username=${encodeURIComponent(username)}`;
  } catch (erreur) {
    message.textContent = erreur.message;
  } finally {
    bouton.disabled = false;
    bouton.textContent = "Se connecter";
  }
});
```[cite: 2, 8, 9, 10, 16, 17, 18]

Envoyez-moi le fichier suivant lorsque vous êtes prête !
