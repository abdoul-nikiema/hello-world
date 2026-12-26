// Récupère le bouton grâce à son identifiant HTML
const bouton = document.getElementById("btn-bonjour");

// Récupère la zone de texte qui affichera le message
const zoneMessage = document.getElementById("message");

// Formate la date du jour en français (ex : 15 décembre 2026)
function obtenirDateDuJour() {
  return new Date().toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Exécute cette action à chaque clic sur le bouton
bouton.addEventListener("click", () => {
  // Construit le message avec la date actuelle
  const dateDuJour = obtenirDateDuJour();
  // Affiche le texte dans la page (sans fenêtre d'alerte)
  zoneMessage.textContent = `Bonjour ! Nous sommes le ${dateDuJour}.`;
});

// Bouton qui active ou désactive la classe "sombre" sur <body>
const btnTheme = document.getElementById("btn-theme");
if (btnTheme) {
  btnTheme.addEventListener("click", () => {
    document.body.classList.toggle("sombre");
  });
}

// Compteur de clics sur le bouton "Dire bonjour"
let nombreClics = 0;
const zoneCompteur = document.getElementById("compteur");
if (bouton && zoneCompteur) {
  bouton.addEventListener("click", () => {
    nombreClics += 1;
    zoneCompteur.textContent = `Nombre de clics : ${nombreClics}`;
  });
}

document.getElementById("annee").textContent = new Date().getFullYear();
