import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 03 - Vérifications générales', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../03-enums.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir les deux éléments demandés', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/enum\s+Genre/);
    expect(codeWithoutComments).toMatch(/monGenrePrefere/);
  });

  test('La syntaxe enum doit être correcte', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/enum\s+Genre\s*\{/);
  });

  test('Le fichier ne doit pas contenir de type any', () => {
    expect(fileContent).not.toMatch(/:\s*any/);
  });
});
