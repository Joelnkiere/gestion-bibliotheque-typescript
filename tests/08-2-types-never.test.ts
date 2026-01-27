import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 08 - Fonction never', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../08-typesAvances.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir une fonction erreur', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/function\s+erreur/);
  });

  test('La fonction erreur doit avoir la signature correcte', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/erreur\s*\(\s*message\s*:\s*string\s*\)\s*:\s*never/);
  });

  test('La fonction doit être implémentée', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/erreur\s*\([^)]*\)\s*:\s*never\s*\{/);
  });

  test('La fonction doit contenir un throw', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/throw/);
  });
});
