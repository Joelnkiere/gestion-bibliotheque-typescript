import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 02 - Tableau (string[])', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../02-tableauxTuples.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('La variable titres doit être déclarée avec le bon type', () => {
    // Vérifie qu'elle est déclarée (let, const, ou var) avec le type string[] HORS commentaires
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/(let|const|var)\s+titres\s*:\s*string\[\]/);
  });

  test('La variable titres doit avoir une annotation de type string[]', () => {
    // Vérifie la présence spécifique de l'annotation de type dans une déclaration
    expect(fileContent).toMatch(/titres\s*:\s*string\[\]/);
    // S'assure que ce n'est pas juste dans un commentaire
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/titres\s*:\s*string\[\]/);
  });

  test('Le tableau titres doit être initialisé avec des valeurs', () => {
    // Vérifie qu\'il y a une initialisation avec des crochets HORS commentaires
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/(let|const|var)\s+titres\s*:\s*string\[\]\s*=\s*\[/);
  });

  test('La déclaration complète doit être présente', () => {
    // Vérifie la déclaration complète hors commentaires
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/(let|const|var)\s+titres\s*:\s*string\[\]\s*=/);
  });
});
