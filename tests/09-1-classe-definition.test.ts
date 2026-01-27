import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 09 - Classe Bibliotheque', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../09-bibliothequeClasse.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir une classe Bibliotheque', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/class\s+Bibliotheque/);
  });

  test('La classe doit avoir une propriété livres', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/livres\s*:\s*Livre\[\]/);
  });

  test('La classe doit être correctement formatée', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/class\s+Bibliotheque\s*\{/);
  });
});
