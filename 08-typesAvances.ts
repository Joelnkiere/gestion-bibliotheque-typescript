/**
 * Exercice 08 – Types avancés
 * Objectifs :
 * - Crée une variable `donneeExterne` de type `unknown`
 * - Vérifie son type avant de l’utiliser
 * - Crée une fonction `erreur(message: string): never` qui lève toujours une erreur
 *
 * Indice : Utilise `if (typeof donneeExterne === "string")` pour la vérifier.
 */
let donneeExterne: unknown;
donneeExterne = "Ceci est une chaîne de caractères";

if (typeof donneeExterne === "string") {
    console.log("La donnée externe est une chaîne de caractères : " + donneeExterne);
}
function erreur(message: string): never {
    throw new Error(message);
}

