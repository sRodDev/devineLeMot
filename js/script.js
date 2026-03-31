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