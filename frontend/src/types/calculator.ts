export type Operation = 'add' | 'subtract' | 'multiply' | 'divide';

export interface CalculationRequest {
  a: number;
  b: number;
  operation: Operation;
}

export interface CalculationResult {
  result: number;
  error?: string;
}

export interface CalculatorState {
  display: string;
  previousValue: number | null;
  operation: Operation | null;
  waitingForOperand: boolean;
  history: string[];
}
