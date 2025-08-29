// Mock all dependencies before importing
jest.mock('@connectrpc/connect', () => ({
  createPromiseClient: jest.fn(() => ({
    add: jest.fn(),
    subtract: jest.fn(),
    multiply: jest.fn(),
    divide: jest.fn(),
  })),
}));

jest.mock('@connectrpc/connect-web', () => ({
  createConnectTransport: jest.fn(() => ({})),
}));

jest.mock('@/gen/calculator/v1/calculator_connect', () => ({
  CalculatorService: {},
}));

import { calculatorClient } from '../client';

describe('Calculator Client', () => {
  test('应该导出calculator客户端', () => {
    expect(calculatorClient).toBeDefined();
    expect(typeof calculatorClient).toBe('object');
  });

  test('客户端应该有所有必需的方法', () => {
    expect(calculatorClient.add).toBeDefined();
    expect(calculatorClient.subtract).toBeDefined();
    expect(calculatorClient.multiply).toBeDefined();
    expect(calculatorClient.divide).toBeDefined();
    
    expect(typeof calculatorClient.add).toBe('function');
    expect(typeof calculatorClient.subtract).toBe('function');
    expect(typeof calculatorClient.multiply).toBe('function');
    expect(typeof calculatorClient.divide).toBe('function');
  });
});
