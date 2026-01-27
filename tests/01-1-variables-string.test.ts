import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 01 - Variable nomBibliotheque (string)', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../01-variables.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir une variable nomBibliotheque de type string', () => {
    // Vérifie la présence de la déclaration avec annotation de type HORS commentaires
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/nomBibliotheque\s*:\s*string/);
    
    // Vérifie qu'elle est déclarée (let, const, ou var)
    expect(codeWithoutComments).toMatch(/(let|const|var)\s+nomBibliotheque\s*:\s*string/);
  });

  test('La variable nomBibliotheque doit utiliser l\'annotation de type string', () => {
    // Vérifie spécifiquement l'annotation de type HORS commentaires
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/nomBibliotheque\s*:\s*string/);
  });
});
