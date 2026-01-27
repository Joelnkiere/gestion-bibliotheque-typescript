import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 05 - Objet utilisateur1', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../05-interfaceUtilisateur.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir un objet utilisateur1 de type Utilisateur', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/utilisateur1\s*:\s*Utilisateur/);
    expect(codeWithoutComments).toMatch(/(let|const|var)\s+utilisateur1\s*:\s*Utilisateur/);
  });

  test('L\'objet utilisateur1 doit être initialisé', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/utilisateur1\s*:\s*Utilisateur\s*=\s*\{/);
  });
});
