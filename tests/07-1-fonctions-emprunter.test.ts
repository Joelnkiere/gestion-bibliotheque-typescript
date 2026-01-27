import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 07 - Fonction emprunterLivre', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../07-fonctions.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir une fonction emprunterLivre', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/function\s+emprunterLivre/);
  });

  test('La fonction emprunterLivre doit avoir la signature correcte', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/emprunterLivre\s*\(\s*utilisateur\s*:\s*Utilisateur\s*,\s*livre\s*:\s*Livre\s*\)\s*:\s*void/);
  });

  test('La fonction doit être implémentée avec un corps', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/emprunterLivre\s*\([^)]*\)\s*:\s*void\s*\{/);
  });
});
