let motATrouver = "";
let motCache = [];
let tentatives = 5;

const NB_TENTATIVES_MAX = 5;

const motDom = document.getElementById("motATrouver");
const essaisDom = document.getElementById("essaisRestants");
const messageDom = document.getElementById("message");
const alphabetDom = document.getElementById("alphabet");
const resetDom = document.getElementById("reset");

creer_lettres_alphabet();
reset();

/**
 * Réinitialiser le jeu
 */

function reset() {
    tentatives = NB_TENTATIVES_MAX;
    messageDom.innerText = "";

    creer_mot_a_rechercher();
    motCache = creer_mot_cache();

    afficher_mot_cache();
    afficher_tentatives();
    reactiver_lettres();
}

/**
 * Créer les boutons contenant les lettres de l'alphabet
 */
function creer_lettres_alphabet() {
    alphabetDom.innerHTML = "";

    for (let i = 65; i <= 90; i++) {
        const lettre = String.fromCharCode(i);
        const bouton = document.createElement("button");

        bouton.textContent = lettre;
        bouton.className = "letter";
        bouton.addEventListener("click", () => rechercher_une_lettre(lettre, bouton));

        alphabetDom.appendChild(bouton);
    }
}

/**
 * Choisir un mot aléatoire dans le dictionnaire
 */
function creer_mot_a_rechercher() {
    const indexAleatoire = Math.floor(Math.random() * dico.length);
    motATrouver = dico[indexAleatoire];
}

/**
 * Créer la version cachée du mot
 * Exemple : BANANE -> ["_", "_", "_", "_", "_", "_"]
 * Les espaces, tirets et apostrophes restent visibles
 */
function creer_mot_cache() {
    const resultat = [];

    for (let i = 0; i < motATrouver.length; i++) {
        const caractere = motATrouver[i];

        if (caractere === " " || caractere === "-" || caractere === "'") {
            resultat.push(caractere);
        } else {
            resultat.push("_");
        }
    }

    return resultat;
}

/**
 * Afficher le mot caché dans le DOM
 */
function afficher_mot_cache() {
    motDom.innerText = motCache.join(" ");
}

/**
 * Afficher le nombre de tentatives restantes
 */
function afficher_tentatives() {
    essaisDom.innerText = tentatives;
}

/**
 * Rechercher une lettre dans le mot
 */
function rechercher_une_lettre(lettre, bouton) {
    bouton.disabled = true;

    let trouve = false;

    if (motATrouver.includes(lettre)) {
        trouve = true;
        reveler_une_lettre(lettre);
    }

    if (!trouve) {
        tentatives--;
    }

    afficher_mot_cache();
    afficher_tentatives();

    if (verif_victoire()) {
        messageDom.innerText = `Bravo ! Vous avez trouvé le mot : ${motATrouver}`;
        bloquer_lettres();
        return;
    }

    if (tentatives === 0) {
        reveler_mot();
        messageDom.innerText = `Perdu ! Le mot à trouver était : ${motATrouver}`;
        bloquer_lettres();
    }
}

/**
 * Révéler une lettre dans le mot affiché
 */
function reveler_une_lettre(lettre) {
    for (let i = 0; i < motATrouver.length; i++) {
        if (motATrouver[i] === lettre) {
            motCache[i] = lettre;
        }
    }
}

/**
 * Vérifier si le jeu est gagné
 */
function verif_victoire() {
    return motCache.join("") === motATrouver;
}

/**
 * Afficher le mot complet
 */
function reveler_mot() {
    motDom.innerText = motATrouver;
}

/**
 * Désactiver toutes les lettres
 */
function bloquer_lettres() {
    const boutons = document.querySelectorAll(".letter");

    boutons.forEach(bouton => {
        bouton.disabled = true;
    });
}

/**
 * Réactiver toutes les lettres
 */
function reactiver_lettres() {
    const boutons = document.querySelectorAll(".letter");

    boutons.forEach(bouton => {
        bouton.disabled = false;
    });
}

resetDom.addEventListener("click", reset);