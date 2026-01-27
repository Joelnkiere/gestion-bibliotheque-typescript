import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 04 - Interface Livre', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../04-interfaceLivre.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir une interface Livre', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/interface\s+Livre/);
  });

  test('L\'interface Livre doit contenir toutes les propriétés demandées', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/id\s*:\s*number/);
    expect(codeWithoutComments).toMatch(/titre\s*:\s*string/);
    expect(codeWithoutComments).toMatch(/auteur\s*:\s*string/);
    expect(codeWithoutComments).toMatch(/genre\s*:\s*Genre/);
    expect(codeWithoutComments).toMatch(/disponible\s*:\s*boolean/);
  });

  test('L\'interface doit être correctement formatée', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/interface\s+Livre\s*\{[\s\S]*\}/);
  });
});
