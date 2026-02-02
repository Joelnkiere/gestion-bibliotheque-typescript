/**
 * Exercice 04 – Interface Livre
 * Objectifs :
 * - Crée une interface `Livre` avec :
 *   - id: number
 *   - titre: string
 *   - auteur: string
 *   - genre: Genre
 *   - disponible: boolean
 * - Crée un objet `livre1` conforme à l’interface
 *
 * Indice : Utilise `interface` pour définir la structure.
 */
interface Livre {
    id: number;
    titre: string;
    auteur: string;
    genre: Genre;
    disponible: boolean;
}
let livre1: Livre = {
    id: 1,
    titre: "Le Petit Prince",
    auteur: "Antoine de Saint-Exupéry",
    genre: Genre.Roman,
    disponible: true
}
console.log(livre1);
