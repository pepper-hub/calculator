import React from 'react';
import { render, screen } from '@testing-library/react';
import Home from '../page';

// Mock Calculator组件
jest.mock('@/components/Calculator', () => {
  return function MockCalculator() {
    return <div data-testid="calculator">Mock Calculator</div>;
  };
});

describe('主页面', () => {
  test('应该正确渲染页面结构', () => {
    render(<Home />);
    
    // 检查标题
    expect(screen.getByText('智能计算器')).toBeInTheDocument();
    
    // 检查副标题
    expect(screen.getByText('使用 Next.js + ConnectRPC 构建的现代计算器')).toBeInTheDocument();
    
    // 检查Calculator组件是否被渲染
    expect(screen.getByTestId('calculator')).toBeInTheDocument();
    
    // 检查页脚
    expect(screen.getByText('支持基础四则运算 • 实时后端计算 • 历史记录')).toBeInTheDocument();
  });

  test('应该有正确的语义结构', () => {
    render(<Home />);
    
    // 检查main元素
    const main = screen.getByRole('main');
    expect(main).toBeInTheDocument();
    
    // 检查标题层级
    const title = screen.getByRole('heading', { level: 1 });
    expect(title).toHaveTextContent('智能计算器');
  });

  test('应该有响应式设计的容器结构', () => {
    const { container } = render(<Home />);
    
    // 检查是否有main元素
    const mainElement = container.querySelector('main');
    expect(mainElement).toBeInTheDocument();
    
    // 检查是否有div容器
    const containerDiv = container.querySelector('div');
    expect(containerDiv).toBeInTheDocument();
  });
});
