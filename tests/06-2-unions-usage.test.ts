import * as fs from 'fs';
import * as path from 'path';

describe('Exercice 06 - Utilisation du type Identifiant', () => {
  let fileContent: string;

  beforeAll(() => {
    const filePath = path.join(__dirname, '../06-unionsTypes.ts');
    fileContent = fs.readFileSync(filePath, 'utf8');
  });

  test('Le type Identifiant doit être utilisé dans les interfaces', () => {
    // Recherche l'utilisation du type dans les interfaces Livre ou Utilisateur HORS commentaires
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    const hasIdentifiantUsage = 
      codeWithoutComments.includes('id: Identifiant') || 
      codeWithoutComments.includes('id:Identifiant') ||
      codeWithoutComments.match(/id\s*:\s*Identifiant/);
    
    expect(hasIdentifiantUsage).toBeTruthy();
  });

  test('La syntaxe d\'union doit être correcte', () => {
    const codeWithoutComments = fileContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    expect(codeWithoutComments).toMatch(/string\s*\|\s*number/);
  });
});
