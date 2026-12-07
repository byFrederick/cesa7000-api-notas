const { media, aprobado, calificacion } = require('../src/notas');

// Tests de ejemplo del proyecto base
test('calcula la media de varias notas', () => {
  expect(media([5, 7, 9])).toBe(8);
});

test('un 4,9 no es un aprobado', () => {
  expect(aprobado(4.9)).toBe(false);
});

test('un 7,5 es un notable', () => {
  expect(calificacion(7.5)).toBe('Notable');
});

// Tests añadidos
describe('media', () => {
  test('redondea a dos decimales', () => {
    expect(media([5, 6, 6])).toBe(5.67);
  });

  test('falla si la lista está vacía', () => {
    expect(() => media([])).toThrow('Hace falta al menos una nota');
  });

  test('falla si una nota está fuera de 0 a 10', () => {
    expect(() => media([5, 11])).toThrow('La nota debe ser un número entre 0 y 10');
  });
});

describe('aprobado', () => {
  test('un 5 justo es un aprobado', () => {
    expect(aprobado(5)).toBe(true);
  });
});

describe('calificacion', () => {
  test.each([
    [0, 'Suspenso'],
    [4.99, 'Suspenso'],
    [5, 'Aprobado'],
    [6, 'Bien'],
    [7, 'Notable'],
    [9, 'Sobresaliente'],
    [10, 'Sobresaliente'],
  ])('un %p es %p', (nota, esperada) => {
    expect(calificacion(nota)).toBe(esperada);
  });

  test('rechaza un valor que no es un número', () => {
    expect(() => calificacion(NaN)).toThrow();
  });
});
