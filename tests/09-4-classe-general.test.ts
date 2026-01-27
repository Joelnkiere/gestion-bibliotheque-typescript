import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 09 - Vérifications générales', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../09-bibliothequeClasse.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le fichier doit contenir tous les éléments demandés', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/class\s+Bibliotheque/);
    expect(codeWithoutComments).toMatch(/ajouterLivre/);
    expect(codeWithoutComments).toMatch(/rechercherParTitre/);
    expect(codeWithoutComments).toMatch(/rechercherParGenre/);
    expect(codeWithoutComments).toMatch(/new\s+Bibliotheque/);
  });

  test('Les types de retour doivent être corrects', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/:\s*void/);
    expect(codeWithoutComments).toMatch(/:\s*Livre\s*\|\s*undefined/);
    expect(codeWithoutComments).toMatch(/:\s*Livre\[\]/);
  });

  test('Le fichier ne doit pas contenir de type any', () => {
    expect(fileContent).not.toMatch(/:\s*any/);
  });
});
