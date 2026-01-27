import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 05 - Interface Utilisateur', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../05-interfaceUtilisateur.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir une interface Utilisateur', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/interface\s+Utilisateur/);
  });

  test('L\'interface Utilisateur doit contenir toutes les propriétés demandées', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/id\s*:\s*number/);
    expect(codeWithoutComments).toMatch(/nom\s*:\s*string/);
    expect(codeWithoutComments).toMatch(/age\s*:\s*number/);
    expect(codeWithoutComments).toMatch(/emprunts\s*:\s*Livre\[\]/);
  });

  test('L\'interface doit être correctement formatée', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/interface\s+Utilisateur\s*\{[\s\S]*\}/);
  });
});
