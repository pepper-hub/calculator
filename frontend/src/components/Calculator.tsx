'use client';

import React, { useState, useCallback } from 'react';
import { calculatorClient } from '@/lib/client';
import { Operation, CalculatorState } from '@/types/calculator';
import styles from './Calculator.module.css';

const Calculator: React.FC = () => {
  const [state, setState] = useState<CalculatorState>({
    display: '0',
    previousValue: null,
    operation: null,
    waitingForOperand: false,
    history: []
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 计算函数
  const calculate = useCallback(async (a: number, b: number, operation: Operation): Promise<number> => {
    setIsLoading(true);
    setError(null);
    
    try {
      const request = { a, b };
      let response;

      switch (operation) {
        case 'add':
          response = await calculatorClient.add(request);
          break;
        case 'subtract':
          response = await calculatorClient.subtract(request);
          break;
        case 'multiply':
          response = await calculatorClient.multiply(request);
          break;
        case 'divide':
          response = await calculatorClient.divide(request);
          break;
        default:
          throw new Error('未知的操作');
      }

      if (response.error) {
        throw new Error(response.error);
      }

      return response.result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '计算错误';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // 输入数字
  const inputNumber = useCallback((num: string) => {
    setState(prevState => {
      if (prevState.waitingForOperand) {
        return {
          ...prevState,
          display: num,
          waitingForOperand: false
        };
      }
      
      return {
        ...prevState,
        display: prevState.display === '0' ? num : prevState.display + num
      };
    });
  }, []);

  // 输入小数点
  const inputDecimal = useCallback(() => {
    setState(prevState => {
      if (prevState.waitingForOperand) {
        return {
          ...prevState,
          display: '0.',
          waitingForOperand: false
        };
      }
      
      if (prevState.display.indexOf('.') === -1) {
        return {
          ...prevState,
          display: prevState.display + '.'
        };
      }
      
      return prevState;
    });
  }, []);

  // 选择操作
  const performOperation = useCallback(async (nextOperation: Operation) => {
    const inputValue = parseFloat(state.display);

    if (state.previousValue === null) {
      setState(prevState => ({
        ...prevState,
        previousValue: inputValue,
        operation: nextOperation,
        waitingForOperand: true
      }));
    } else if (state.operation) {
      const currentValue = state.previousValue || 0;
      
      try {
        const result = await calculate(currentValue, inputValue, state.operation);
        const historyEntry = `${currentValue} ${getOperationSymbol(state.operation)} ${inputValue} = ${result}`;
        
        setState(prevState => ({
          ...prevState,
          display: result.toString(),
          previousValue: result,
          operation: nextOperation,
          waitingForOperand: true,
          history: [...prevState.history, historyEntry]
        }));
      } catch (err) {
        setState(prevState => ({
          ...prevState,
          previousValue: null,
          operation: null,
          waitingForOperand: true
        }));
      }
    }
  }, [state, calculate]);

  // 计算结果
  const performCalculation = useCallback(async () => {
    const inputValue = parseFloat(state.display);

    if (state.previousValue !== null && state.operation) {
      try {
        const result = await calculate(state.previousValue, inputValue, state.operation);
        const historyEntry = `${state.previousValue} ${getOperationSymbol(state.operation)} ${inputValue} = ${result}`;
        
        setState(prevState => ({
          ...prevState,
          display: result.toString(),
          previousValue: null,
          operation: null,
          waitingForOperand: true,
          history: [...prevState.history, historyEntry]
        }));
      } catch (err) {
        setState(prevState => ({
          ...prevState,
          previousValue: null,
          operation: null,
          waitingForOperand: true
        }));
      }
    }
  }, [state, calculate]);

  // 清除
  const clear = useCallback(() => {
    setState({
      display: '0',
      previousValue: null,
      operation: null,
      waitingForOperand: false,
      history: []
    });
    setError(null);
  }, []);

  // 退格
  const backspace = useCallback(() => {
    setState(prevState => {
      if (prevState.display.length > 1) {
        return {
          ...prevState,
          display: prevState.display.slice(0, -1)
        };
      }
      return {
        ...prevState,
        display: '0'
      };
    });
  }, []);

  // 获取操作符号
  const getOperationSymbol = (operation: Operation): string => {
    switch (operation) {
      case 'add': return '+';
      case 'subtract': return '-';
      case 'multiply': return '×';
      case 'divide': return '÷';
      default: return '';
    }
  };

  return (
    <div className={styles.calculator}>
      <div className={styles.display}>
        <div className={styles.result} data-testid="calculator-display">
          {isLoading ? '计算中...' : state.display}
        </div>
        {error && <div className={styles.error}>{error}</div>}
        {state.operation && (
          <div className={styles.operation}>
            {state.previousValue} {getOperationSymbol(state.operation)}
          </div>
        )}
      </div>

      <div className={styles.buttons}>
        <button className={styles.button} onClick={clear}>C</button>
        <button className={styles.button} onClick={backspace}>⌫</button>
        <button className={styles.button} disabled>+/-</button>
        <button 
          className={`${styles.button} ${styles.operator}`}
          onClick={() => performOperation('divide')}
          disabled={isLoading}
        >
          ÷
        </button>

        <button className={styles.button} onClick={() => inputNumber('7')}>7</button>
        <button className={styles.button} onClick={() => inputNumber('8')}>8</button>
        <button className={styles.button} onClick={() => inputNumber('9')}>9</button>
        <button 
          className={`${styles.button} ${styles.operator}`}
          onClick={() => performOperation('multiply')}
          disabled={isLoading}
        >
          ×
        </button>

        <button className={styles.button} onClick={() => inputNumber('4')}>4</button>
        <button className={styles.button} onClick={() => inputNumber('5')}>5</button>
        <button className={styles.button} onClick={() => inputNumber('6')}>6</button>
        <button 
          className={`${styles.button} ${styles.operator}`}
          onClick={() => performOperation('subtract')}
          disabled={isLoading}
        >
          -
        </button>

        <button className={styles.button} onClick={() => inputNumber('1')}>1</button>
        <button className={styles.button} onClick={() => inputNumber('2')}>2</button>
        <button className={styles.button} onClick={() => inputNumber('3')}>3</button>
        <button 
          className={`${styles.button} ${styles.operator}`}
          onClick={() => performOperation('add')}
          disabled={isLoading}
        >
          +
        </button>

        <button 
          className={`${styles.button} ${styles.zero}`}
          onClick={() => inputNumber('0')}
        >
          0
        </button>
        <button className={styles.button} onClick={inputDecimal}>.</button>
        <button 
          className={`${styles.button} ${styles.equals}`}
          onClick={performCalculation}
          disabled={isLoading}
        >
          =
        </button>
      </div>

      {state.history.length > 0 && (
        <div className={styles.history}>
          <h3>计算历史</h3>
          <div className={styles.historyList}>
            {state.history.slice(-5).map((entry, index) => (
              <div key={index} className={styles.historyItem}>
                {entry}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Calculator;
