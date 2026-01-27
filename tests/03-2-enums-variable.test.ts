import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 03 - Variable monGenrePrefere', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../03-enums.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir une variable monGenrePrefere de type Genre', () => {
    // Vérifie la présence de la variable avec annotation de type HORS commentaires
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/monGenrePrefere\s*:\s*Genre/);
    
    // Vérifie qu'elle est déclarée (let, const, ou var)
    expect(codeWithoutComments).toMatch(/(let|const|var)\s+monGenrePrefere\s*:\s*Genre/);
  });

  test('La variable doit être assignée à une valeur de l\'enum', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/monGenrePrefere\s*:\s*Genre\s*=\s*Genre\./);
  });
});
