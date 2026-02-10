/**
 * Exercice 07 – Fonctions avec typage
 * Objectifs :
 * - Crée une fonction `emprunterLivre(utilisateur: Utilisateur, livre: Livre): void`
 *   → Ajoute le livre aux emprunts seulement si `livre.disponible` est true
 *   → Change `livre.disponible` en false
 * - Crée une fonction `retournerLivre(utilisateur: Utilisateur, livre: Livre): void`
 *   → Retire le livre de la liste des emprunts et remet `disponible` à true
 *
 * Indice : Utilise les types définis précédemment pour sécuriser les fonctions.
 */
const emprunterLivre=(utilisateur: Utilisateur, livre: Livre): void => {
    if(livre.disponible){
        utilisateur.emprunts.push(livre);
        livre.disponible = false;

    }

}
function retournerLivre(utilisateur: Utilisateur, livre: Livre): void {
    const index = utilisateur.emprunts.indexOf(livre);
    if (index !== -1) {
        utilisateur.emprunts.splice(index, 1);
        livre.disponible = true;
    }
}


