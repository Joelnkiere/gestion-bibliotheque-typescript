import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 08 - Variable unknown', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../08-typesAvances.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir une variable donneeExterne de type unknown', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/donneeExterne\s*:\s*unknown/);
    expect(codeWithoutComments).toMatch(/(let|const|var)\s+donneeExterne\s*:\s*unknown/);
  });

  test('Le fichier doit contenir une vérification de type', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/typeof\s+donneeExterne/);
  });

  test('La vérification doit utiliser une condition if', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/if\s*\(\s*typeof/);
  });
});
