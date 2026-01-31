[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/s58xKEfB)
# Tests TypeScript - Projet Bibliothèque

## Contexte et Objectifs

Ces exercices TypeScript ont été conçus pour offrir une **formation pratique et progressive** au développement TypeScript à travers un projet concret : **la gestion d'une bibliothèque**.

### But pédagogique

L'objectif est de maîtriser **progressivement** les concepts fondamentaux de TypeScript en construisant étape par étape un système de gestion de bibliothèque. Chaque exercice introduit de nouveaux concepts tout en s'appuyant sur les précédents, créant une courbe d'apprentissage naturelle.

### Approche méthodologique

- **Apprentissage par la pratique** : Chaque concept est immédiatement mis en application
- **Validation continue** : Tests automatisés pour vérifier la compréhension
- **Feedback immédiat** : Détection rapide des erreurs et incompréhensions
- **Progression maîtrisée** : Chaque étape valide avant de passer à la suivante

### Compétences développées

À travers ces exercices, vous développerez :
- **Typage TypeScript** : Variables, fonctions, interfaces, classes
- **Structures de données** : Tableaux, tuples, objets complexes
- **Concepts avancés** : Types unions, types génériques, type guards
- **Bonnes pratiques** : Architecture de code, lisibilité, maintenabilité
- **Méthodologie** : Tests, debugging, développement incrémental

### Projet fil rouge : Système de Bibliothèque

Le choix d'un système de bibliothèque comme fil rouge permet de :
- **Contextualiser** l'apprentissage avec un domaine familier
- **Illustrer** concrètement l'utilité de chaque concept TypeScript
- **Construire** progressivement une application fonctionnelle
- **Démontrer** l'évolution de la complexité et de la robustesse du code

## Vue d'ensemble

Ce projet contient 9 exercices TypeScript progressifs, chacun découpé en tests granulaires pour faciliter l'apprentissage et le debugging.

## Structure des tests

Chaque exercice suit la convention de nommage : `XX-Y-nom-test.ts`
- `XX` : Numéro de l'exercice (01-09)
- `Y` : Numéro du sous-test (1, 2, 3, 4...)
- `nom` : Description du test

## Exercices disponibles

### 01 - Variables et Types primitifs
- **01-1-variables-string** : Test de la variable `nomBibliotheque: string`
- **01-2-variables-number** : Test de la variable `nombreLivres: number`
- **01-3-variables-boolean** : Test de la variable `estOuverte: boolean`
- **01-4-variables-general** : Vérifications générales

### 02 - Tableaux et Tuples
- **02-1-tableaux-array** : Test du tableau `titres: string[]`
- **02-2-tableaux-tuple** : Test du tuple `[string, number]`
- **02-3-tableaux-general** : Vérifications générales

### 03 - Enums
- **03-1-enums-definition** : Test de l'enum `Genre`
- **03-2-enums-variable** : Test de la variable `monGenrePrefere: Genre`
- **03-3-enums-general** : Vérifications générales

### 04 - Interface Livre
- **04-1-interface-definition** : Test de l'interface `Livre`
- **04-2-interface-object** : Test de l'objet `livre1: Livre`
- **04-3-interface-general** : Vérifications générales

### 05 - Interface Utilisateur
- **05-1-interface-utilisateur** : Test de l'interface `Utilisateur`
- **05-2-interface-objet** : Test de l'objet `utilisateur1: Utilisateur`
- **05-3-interface-general** : Vérifications générales

### 06 - Types Unions
- **06-1-unions-definition** : Test du type `Identifiant = string | number`
- **06-2-unions-usage** : Test de l'utilisation du type

### 07 - Fonctions avec typage
- **07-1-fonctions-emprunter** : Test de `emprunterLivre()`
- **07-2-fonctions-retourner** : Test de `retournerLivre()`
- **07-3-fonctions-general** : Vérifications générales

### 08 - Types avancés
- **08-1-types-unknown** : Test de la variable `unknown` et type guard
- **08-2-types-never** : Test de la fonction `erreur(): never`
- **08-3-types-general** : Vérifications générales

### 09 - Classe Bibliothèque
- **09-1-classe-definition** : Test de la classe `Bibliotheque`
- **09-2-classe-methodes** : Test des méthodes de la classe
- **09-3-classe-instance** : Test de l'instanciation
- **09-4-classe-general** : Vérifications générales

## Scripts disponibles

### Tests individuels
```bash
# Exercice 01
npm run test:01-1-variables-string
npm run test:01-2-variables-number
npm run test:01-3-variables-boolean
npm run test:01-4-variables-general

# Exercice 02
npm run test:02-1-tableaux-array
npm run test:02-2-tableaux-tuple
npm run test:02-3-tableaux-general

# Exercice 03
npm run test:03-1-enums-definition
npm run test:03-2-enums-variable
npm run test:03-3-enums-general

# ... etc pour tous les exercices
```

### Tests par exercice complet
```bash
npm run test:01-all  # Tous les tests de l'exercice 01
npm run test:02-all  # Tous les tests de l'exercice 02
npm run test:03-all  # Tous les tests de l'exercice 03
npm run test:04-all  # Tous les tests de l'exercice 04
npm run test:05-all  # Tous les tests de l'exercice 05
npm run test:06-all  # Tous les tests de l'exercice 06
npm run test:07-all  # Tous les tests de l'exercice 07
npm run test:08-all  # Tous les tests de l'exercice 08
npm run test:09-all  # Tous les tests de l'exercice 09
```

### Tests globaux
```bash
npm test           # Tous les tests
npm run test:watch # Mode watch
```

## Utilisation pédagogique

1. **Tests granulaires** : Chaque concept peut être testé individuellement
2. **Feedback précis** : L'apprenant sait exactement ce qui ne fonctionne pas
3. **Progression étape par étape** : Possibilité de valider un élément à la fois
4. **Debugging facilité** : Isolation des problèmes

## Exemple de workflow d'apprentissage

1. Lire l'exercice dans le fichier `.ts`
2. Implémenter une partie (ex: variable string)
3. Tester avec `npm run test:01-1-variables-string`
4. Corriger si nécessaire
5. Passer à l'élément suivant
6. Tester l'ensemble avec `npm run test:01-all`

Cette approche permet un apprentissage progressif et une validation continue du code.
