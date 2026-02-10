/**
 * Exercice 06 – Types Unions
 * Objectifs :
 * - Crée un type `Identifiant` qui peut être `string` ou `number`
 * - Utilise ce type pour typer les identifiants de `Livre` et `Utilisateur`
 *
 * Indice : Utilise `type Identifiant = string | number`.
 */

type Identifiant = string | number;
interface Livre1 {
    id: Identifiant;
    titre: string;
    auteur: string;
    genre: string;
    disponible: boolean;
}
interface Utilisateur1 {
    id: Identifiant;
    nom: string;
    age: number;
    emprunts: Livre[];
}
