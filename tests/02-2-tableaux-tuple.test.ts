import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 02 - Tuple [string, number]', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../02-tableauxTuples.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('La variable livre doit être déclarée avec le bon type', () => {
    // Vérifie qu'elle est déclarée (let, const, ou var) avec le type tuple HORS commentaires
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/(let|const|var)\s+livre\s*:\s*\[\s*string\s*,\s*number\s*\]/);
  });

  test('La variable livre doit avoir une annotation de type [string, number]', () => {
    // Vérifie la présence spécifique de l'annotation de type dans une déclaration
    expect(fileContent).toMatch(/livre\s*:\s*\[\s*string\s*,\s*number\s*\]/);
    // S'assure que ce n'est pas juste dans un commentaire
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/livre\s*:\s*\[\s*string\s*,\s*number\s*\]/);
  });

  test('Le tuple livre doit être initialisé avec des valeurs', () => {
    // Vérifie qu\'il y a une initialisation avec des crochets HORS commentaires
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/(let|const|var)\s+livre\s*:\s*\[\s*string\s*,\s*number\s*\]\s*=\s*\[/);
  });

  test('La déclaration complète doit être présente', () => {
    // Vérifie la déclaration complète hors commentaires
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/(let|const|var)\s+livre\s*:\s*\[\s*string\s*,\s*number\s*\]\s*=/);
  });
});
