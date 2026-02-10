/**
 * Exercice 09 – Classe Bibliothèque
 * Objectifs :
 * - Implémente une classe `Bibliotheque` avec :
 *   - Une propriété `livres: Livre[]`
 *   - Une méthode `ajouterLivre(livre: Livre): void`
 *   - Une méthode `rechercherParTitre(titre: string): Livre | undefined`
 *   - Une méthode `rechercherParGenre(genre: Genre): Livre[]`
 * - Crée une instance et ajoute des livres de test
 *
 * Bonus :
 * - Compare l’utilisation de `type` et `interface` pour représenter un livre
 */


class Bibliotheque {
    livres: Livre[];
    constructor() {
        this.livres = [];
    }
    ajouterLivre(livre: Livre): void {
        this.livres.push(livre);
    }
    rechercherParTitre(titre: string): Livre | undefined {
        return this.livres.find(livre => livre.titre === titre);
    }
    rechercherParGenre(genre: Genre): Livre[] {
        return this.livres.filter(livre => livre.genre === genre);
    }
}
const maBibliotheque = new Bibliotheque();
maBibliotheque.ajouterLivre({
    id: 1,
    titre: "Le Petit Prince",
    auteur: "Antoine de Saint-Exupéry",
    genre: Genre.ScienceFiction,
    disponible: true
});
maBibliotheque.ajouterLivre({
    id: 2,
    titre: "Moby Dick",
    auteur: "Herman Melville",
    genre: Genre.Roman,
    disponible: true
});
console.log(maBibliotheque.rechercherParTitre("Le Petit Prince"));
console.log(maBibliotheque.rechercherParGenre(Genre.Roman));
// compare type et interface pour un livre
type LivreType = {
    id: Identifiant;
    titre: string;
    auteur: string;
    genre: Genre;
    disponible: boolean;
}
interface LivreInterface {
    id: Identifiant;
    titre: string;
    auteur: string;
    genre: Genre;
    disponible: boolean;
}

interface LivreInterface {
    id: Identifiant;
    titre: string;
    auteur: string;
    genre: Genre;
    disponible: boolean;
    nombrePages: number; // Propriété supplémentaire pour l'interface
}
// type LivreType = {  // un type ne peut pas être redéclaré
//     id: Identifiant;
//     titre: string;
//     auteur: string;
//     genre: Genre;
//     disponible: boolean;
//     // nombrePages: number; // Propriété supplémentaire pour le type (non autorisée)
// }
/*
1.la meme interface peut être déclarée plusieurs fois, et TypeScript les fusionnera automatiquement,
 tandis que le type ne peut être déclaré qu'une seule fois.
2. L'interface est principalement utilisée pour définir des formes d'objets et peut être étendue,
 tandis que le type est plus flexible et peut représenter des types primitifs,
  des unions, des intersections, etc.
3.L'interface peut être étendue ou fusionnée,
tandis que le type ne peut pas être modifié après sa déclaration.
*/