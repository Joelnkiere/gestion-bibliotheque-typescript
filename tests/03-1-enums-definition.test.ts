import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 03 - Enum Genre', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../03-enums.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir un enum Genre', () => {
    // Vérifie la présence de l'enum HORS commentaires
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/enum\s+Genre/);
  });

  test('L\'enum Genre doit contenir les valeurs demandées', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/Roman/);
    expect(codeWithoutComments).toMatch(/ScienceFiction/);
    expect(codeWithoutComments).toMatch(/Biographie/);
    expect(codeWithoutComments).toMatch(/Poésie/);
  });

  test('L\'enum doit être correctement formaté', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/enum\s+Genre\s*\{[\s\S]*\}/);
  });
});
