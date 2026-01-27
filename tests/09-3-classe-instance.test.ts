import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 09 - Instance et utilisation', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../09-bibliothequeClasse.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir une instance de Bibliotheque', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/new\s+Bibliotheque/);
  });

  test('L\'instance doit être stockée dans une variable', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/(let|const|var)\s+\w+\s*=\s*new\s+Bibliotheque/);
  });
});
