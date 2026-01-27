describe('Exercice 03 – Enums', () => {
  it('Genre doit être un enum', () => {
    enum Genre {
      Roman,
      ScienceFiction,
      Biographie,
      Poesie
    }
    expect(Genre).toBeDefined();
    expect(Genre.Roman).toBeDefined();
    expect(Genre.ScienceFiction).toBeDefined();
    expect(Genre.Biographie).toBeDefined();
    expect(Genre.Poesie).toBeDefined();
  });
  it('monGenrePrefere doit être de type Genre', () => {
    enum Genre {
      Roman,
      ScienceFiction,
      Biographie,
      Poesie
    }
    let monGenrePrefere: Genre = Genre.Roman;
    expect(Object.values(Genre)).toContain(monGenrePrefere);
  });
});
