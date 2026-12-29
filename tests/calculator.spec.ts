
import { Calculator } from '../src/Calculator';

describe('Calculator', () => {
  let calculator: Calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  describe('Addition', () => {
    test('should add two positive numbers', () => {
      expect(calculator.calculate('add', 5, 3)).toBe(8);
    });

    test('should add a positive and a negative number', () => {
      expect(calculator.calculate('add', 5, -3)).toBe(2);
    });

    test('should return zero when adding opposite numbers', () => {
      expect(calculator.calculate('add', 5, -5)).toBe(0);
    });
  });

  describe('Subtraction', () => {
    test('should subtract two positive numbers', () => {
      expect(calculator.calculate('subtract', 10, 4)).toBe(6);
    });

    test('should return a negative result', () => {
      expect(calculator.calculate('subtract', 4, 10)).toBe(-6);
    });

    test('should return zero when subtracting equal numbers', () => {
      expect(calculator.calculate('subtract', 5, 5)).toBe(0);
    });
  });

  describe('Multiplication', () => {
    test('should multiply two positive numbers', () => {
      expect(calculator.calculate('multiply', 4, 3)).toBe(12);
    });

    test('should multiply a positive and a negative number', () => {
      expect(calculator.calculate('multiply', 4, -3)).toBe(-12);
    });

    test('should return zero when multiplying by zero', () => {
      expect(calculator.calculate('multiply', 5, 0)).toBe(0);
    });
  });

  describe('Division', () => {
    test('should divide two positive numbers', () => {
      expect(calculator.calculate('divide', 10, 2)).toBe(5);
    });

    test('should return a decimal result', () => {
      expect(calculator.calculate('divide', 10, 4)).toBe(2.5);
    });

    test('should throw an error when dividing by zero', () => {
      expect(() => calculator.calculate('divide', 10, 0))
        .toThrow('Cannot divide by zero');
    });
  });

  describe('Power', () => {
    test('should raise a number to a positive power', () => {
      expect(calculator.calculate('power', 2, 3)).toBe(8);
    });

    test('should return one when exponent is zero', () => {
      expect(calculator.calculate('power', 5, 0)).toBe(1);
    });

    test('should calculate a negative exponent', () => {
      expect(calculator.calculate('power', 2, -2))
        .toBeCloseTo(0.25);
    });
  });

  describe('Modulo', () => {
    test('should return the remainder of division', () => {
      expect(calculator.calculate('modulo', 10, 3)).toBe(1);
    });

    test('should return zero when there is no remainder', () => {
      expect(calculator.calculate('modulo', 10, 2)).toBe(0);
    });

    test('should throw an error for modulo by zero', () => {
      expect(() => calculator.calculate('modulo', 10, 0))
        .toThrow('Cannot calculate modulo by zero');
    });
  });

  describe('Invalid operations', () => {
    test('should throw an error for an unknown operation', () => {
      expect(() => calculator.calculate('unknown', 5, 3))
        .toThrow('Invalid operation');
    });

    test('should not return an incorrect addition result', () => {
      expect(calculator.calculate('add', 5, 3))
        .not.toBe(10);
    });
  });
});
