import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 07 - Vérifications générales', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../07-fonctions.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir les deux fonctions demandées', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/emprunterLivre/);
    expect(codeWithoutComments).toMatch(/retournerLivre/);
  });

  test('Les fonctions doivent avoir le type de retour void', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/:\s*void/);
  });

  test('Les fonctions doivent utiliser les types Utilisateur et Livre', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/Utilisateur/);
    expect(codeWithoutComments).toMatch(/Livre/);
  });
});
