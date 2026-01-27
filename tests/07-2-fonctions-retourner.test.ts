import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 07 - Fonction retournerLivre', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../07-fonctions.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir une fonction retournerLivre', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/function\s+retournerLivre/);
  });

  test('La fonction retournerLivre doit avoir la signature correcte', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/retournerLivre\s*\(\s*utilisateur\s*:\s*Utilisateur\s*,\s*livre\s*:\s*Livre\s*\)\s*:\s*void/);
  });

  test('La fonction doit être implémentée avec un corps', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/retournerLivre\s*\([^)]*\)\s*:\s*void\s*\{/);
  });
});
