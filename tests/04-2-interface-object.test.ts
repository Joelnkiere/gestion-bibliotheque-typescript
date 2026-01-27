import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 04 - Objet livre1', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../04-interfaceLivre.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir un objet livre1 de type Livre', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/livre1\s*:\s*Livre/);
    expect(codeWithoutComments).toMatch(/(let|const|var)\s+livre1\s*:\s*Livre/);
  });

  test('L\'objet livre1 doit être initialisé', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/livre1\s*:\s*Livre\s*=\s*\{/);
  });
});
