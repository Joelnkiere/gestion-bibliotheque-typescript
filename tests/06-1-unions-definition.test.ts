import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 06 - Type Union Identifiant', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../06-unionsTypes.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir un type Identifiant', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/type\s+Identifiant/);
  });

  test('Le type Identifiant doit être une union de string et number', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/type\s+Identifiant\s*=\s*string\s*\|\s*number/);
  });

  test('Le type doit être exporté', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/export\s+type\s+Identifiant/);
  });
});
