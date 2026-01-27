import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 08 - Vérifications générales', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../08-typesAvances.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir les deux éléments demandés', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/donneeExterne/);
    expect(codeWithoutComments).toMatch(/function\s+erreur/);
  });

  test('Les types avancés doivent être utilisés', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/unknown/);
    expect(codeWithoutComments).toMatch(/never/);
  });

  test('Le guard de type doit être présent', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/typeof/);
  });
});
