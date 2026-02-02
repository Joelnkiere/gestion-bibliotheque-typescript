/**
 * Exercice 05 – Interface Utilisateur
 * Objectifs :
 * - Crée une interface `Utilisateur` avec :
 *   - id: number
 *   - nom: string
 *   - age: number
 *   - emprunts: Livre[]
 * - Crée un objet `utilisateur1` conforme à cette interface
 *
 * Indice : Un utilisateur peut emprunter plusieurs livres, donc `Livre[]`.
 */
interface Utilisateur {
    id: number;
    nom: string;
    age: number;
    emprunts: Livre[];
}
let utilisateur1: Utilisateur = {
    id: 1,
    nom: "John Doe",
    age: 30,
    emprunts: []
}
console.log(utilisateur1);

