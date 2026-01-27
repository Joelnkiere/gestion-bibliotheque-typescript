import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 09 - Méthodes de la classe', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../09-bibliothequeClasse.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('La classe doit avoir une méthode ajouterLivre', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/ajouterLivre\s*\(\s*livre\s*:\s*Livre\s*\)\s*:\s*void/);
  });

  test('La classe doit avoir une méthode rechercherParTitre', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/rechercherParTitre\s*\(\s*titre\s*:\s*string\s*\)\s*:\s*Livre\s*\|\s*undefined/);
  });

  test('La classe doit avoir une méthode rechercherParGenre', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/rechercherParGenre\s*\(\s*genre\s*:\s*Genre\s*\)\s*:\s*Livre\[\]/);
  });
});
