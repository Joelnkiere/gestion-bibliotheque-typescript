import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 05 - Vérifications générales', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../05-interfaceUtilisateur.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir les deux éléments demandés', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/interface\s+Utilisateur/);
    expect(codeWithoutComments).toMatch(/utilisateur1/);
  });

  test('La syntaxe interface doit être correcte', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/interface\s+Utilisateur\s*\{/);
  });

  test('Le fichier ne doit pas contenir de type any', () => {
    expect(fileContent).not.toMatch(/:\s*any/);
  });
});
