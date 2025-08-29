import { Operation, CalculationRequest, CalculationResult, CalculatorState } from '../calculator';

describe('Calculator Types', () => {
  describe('Operation类型', () => {
    test('应该包含所有支持的操作', () => {
      const operations: Operation[] = ['add', 'subtract', 'multiply', 'divide'];
      
      operations.forEach(operation => {
        expect(['add', 'subtract', 'multiply', 'divide']).toContain(operation);
      });
    });
  });

  describe('CalculationRequest接口', () => {
    test('应该有正确的结构', () => {
      const request: CalculationRequest = {
        a: 5,
        b: 3,
        operation: 'add'
      };

      expect(request).toHaveProperty('a');
      expect(request).toHaveProperty('b');
      expect(request).toHaveProperty('operation');
      expect(typeof request.a).toBe('number');
      expect(typeof request.b).toBe('number');
      expect(['add', 'subtract', 'multiply', 'divide']).toContain(request.operation);
    });
  });

  describe('CalculationResult接口', () => {
    test('应该有正确的结构 - 成功结果', () => {
      const result: CalculationResult = {
        result: 8
      };

      expect(result).toHaveProperty('result');
      expect(typeof result.result).toBe('number');
    });

    test('应该有正确的结构 - 错误结果', () => {
      const result: CalculationResult = {
        result: 0,
        error: '除数不能为零'
      };

      expect(result).toHaveProperty('result');
      expect(result).toHaveProperty('error');
      expect(typeof result.result).toBe('number');
      expect(typeof result.error).toBe('string');
    });
  });

  describe('CalculatorState接口', () => {
    test('应该有正确的结构', () => {
      const state: CalculatorState = {
        display: '0',
        previousValue: null,
        operation: null,
        waitingForOperand: false,
        history: []
      };

      expect(state).toHaveProperty('display');
      expect(state).toHaveProperty('previousValue');
      expect(state).toHaveProperty('operation');
      expect(state).toHaveProperty('waitingForOperand');
      expect(state).toHaveProperty('history');
      
      expect(typeof state.display).toBe('string');
      expect(state.previousValue === null || typeof state.previousValue === 'number').toBe(true);
      expect(state.operation === null || ['add', 'subtract', 'multiply', 'divide'].includes(state.operation)).toBe(true);
      expect(typeof state.waitingForOperand).toBe('boolean');
      expect(Array.isArray(state.history)).toBe(true);
    });

    test('应该支持有值的状态', () => {
      const state: CalculatorState = {
        display: '123',
        previousValue: 456,
        operation: 'add',
        waitingForOperand: true,
        history: ['1 + 1 = 2', '2 * 3 = 6']
      };

      expect(state.display).toBe('123');
      expect(state.previousValue).toBe(456);
      expect(state.operation).toBe('add');
      expect(state.waitingForOperand).toBe(true);
      expect(state.history).toHaveLength(2);
      expect(state.history[0]).toBe('1 + 1 = 2');
      expect(state.history[1]).toBe('2 * 3 = 6');
    });
  });
});
