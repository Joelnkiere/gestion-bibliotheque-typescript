import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 01 - Vérifications générales', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../01-variables.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Les trois variables doivent être déclarées dans le fichier', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    const variableDeclarations = codeWithoutComments.match(/(let|const|var)\s+\w+\s*:\s*(string|number|boolean)/g);
    expect(variableDeclarations).not.toBeNull();
    expect(variableDeclarations!.length).toBeGreaterThanOrEqual(3);
  });

  test('Les annotations de type TypeScript doivent être utilisées correctement', () => {
    // Vérifie que les annotations de type sont présentes avec la syntaxe correcte HORS commentaires
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/:\s*string/);
    expect(codeWithoutComments).toMatch(/:\s*number/);
    expect(codeWithoutComments).toMatch(/:\s*boolean/);
  });

  test('Le fichier ne doit pas contenir de type any (bonne pratique)', () => {
    expect(fileContent).not.toMatch(/:\s*any/);
  });

  test('Toutes les variables demandées sont présentes', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/nomBibliotheque/);
    expect(codeWithoutComments).toMatch(/nombreLivres/);
    expect(codeWithoutComments).toMatch(/estOuverte/);
  });
});
