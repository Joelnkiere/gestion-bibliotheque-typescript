import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 01 - Variable nombreLivres (number)', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../01-variables.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir une variable nombreLivres de type number', () => {
    // Vérifie la présence de la déclaration avec annotation de type HORS commentaires
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/nombreLivres\s*:\s*number/);
    
    // Vérifie qu'elle est déclarée (let, const, ou var)
    expect(codeWithoutComments).toMatch(/(let|const|var)\s+nombreLivres\s*:\s*number/);
  });

  test('La variable nombreLivres doit utiliser l\'annotation de type number', () => {
    // Vérifie spécifiquement l'annotation de type HORS commentaires
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/nombreLivres\s*:\s*number/);
  });
});
