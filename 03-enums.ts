/**
 * Exercice 03 – Enums
 * Objectifs :
 * - Crée un `enum Genre` avec les valeurs : Roman, ScienceFiction, Biographie, Poésie
 * - Crée une variable `monGenrePrefere` de type Genre
 *
 * Indice : Utilise `enum Nom { ... }`.
 */

enum Genre {
    Roman,
    ScienceFiction,
    Biographie,
    Poesie
}
let monGenrePrefere: Genre = Genre.Roman;
console.log(monGenrePrefere);
