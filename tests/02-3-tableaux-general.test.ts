import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 02 - Vérifications générales', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../02-tableauxTuples.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir les deux variables demandées', () => {
    expect(fileContent).toMatch(/titres/);
    expect(fileContent).toMatch(/livre/);
  });

  test('Les variables doivent être déclarées avec let, const ou var', () => {
    const variableDeclarations = fileContent.match(/(let|const|var)\s+\w+/g);
    expect(variableDeclarations).not.toBeNull();
    expect(variableDeclarations!.length).toBeGreaterThanOrEqual(2);
  });

  test('Les annotations de type doivent être correctes', () => {
    expect(fileContent).toMatch(/string\[\]/);
    expect(fileContent).toMatch(/\[\s*string\s*,\s*number\s*\]/);
  });

  test('Le fichier ne doit pas contenir de type any', () => {
    expect(fileContent).not.toMatch(/:\s*any/);
  });

  test('Les deux variables doivent être initialisées', () => {
    // Compte le nombre d'initialisations avec =
    const initializations = fileContent.match(/=\s*\[/g);
    expect(initializations).not.toBeNull();
    expect(initializations!.length).toBeGreaterThanOrEqual(2);
  });
});
