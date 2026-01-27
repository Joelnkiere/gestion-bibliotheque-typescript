import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 01 - Variable estOuverte (boolean)', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../01-variables.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir une variable estOuverte de type boolean', () => {
    // Vérifie la présence de la déclaration avec annotation de type HORS commentaires
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/estOuverte\s*:\s*boolean/);
    
    // Vérifie qu'elle est déclarée (let, const, ou var)
    expect(codeWithoutComments).toMatch(/(let|const|var)\s+estOuverte\s*:\s*boolean/);
  });

  test('La variable estOuverte doit utiliser l\'annotation de type boolean', () => {
    // Vérifie spécifiquement l'annotation de type HORS commentaires
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/estOuverte\s*:\s*boolean/);
  });
});
