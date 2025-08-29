package service

import (
	"context"
	"math"

	"connectrpc.com/connect"

	calculatorv1 "calculator-backend/gen/proto/calculator/v1"
)

// CalculatorService implements the calculator service
type CalculatorService struct{}

// NewCalculatorService creates a new calculator service
func NewCalculatorService() *CalculatorService {
	return &CalculatorService{}
}

// Add performs addition of two numbers
func (s *CalculatorService) Add(
	ctx context.Context,
	req *connect.Request[calculatorv1.CalculateRequest],
) (*connect.Response[calculatorv1.CalculateResponse], error) {
	result := req.Msg.A + req.Msg.B
	
	if math.IsInf(result, 0) || math.IsNaN(result) {
		return connect.NewResponse(&calculatorv1.CalculateResponse{
			Result: 0,
			Error:  "计算结果溢出或无效",
		}), nil
	}

	return connect.NewResponse(&calculatorv1.CalculateResponse{
		Result: result,
		Error:  "",
	}), nil
}

// Subtract performs subtraction of two numbers
func (s *CalculatorService) Subtract(
	ctx context.Context,
	req *connect.Request[calculatorv1.CalculateRequest],
) (*connect.Response[calculatorv1.CalculateResponse], error) {
	result := req.Msg.A - req.Msg.B
	
	if math.IsInf(result, 0) || math.IsNaN(result) {
		return connect.NewResponse(&calculatorv1.CalculateResponse{
			Result: 0,
			Error:  "计算结果溢出或无效",
		}), nil
	}

	return connect.NewResponse(&calculatorv1.CalculateResponse{
		Result: result,
		Error:  "",
	}), nil
}

// Multiply performs multiplication of two numbers
func (s *CalculatorService) Multiply(
	ctx context.Context,
	req *connect.Request[calculatorv1.CalculateRequest],
) (*connect.Response[calculatorv1.CalculateResponse], error) {
	result := req.Msg.A * req.Msg.B
	
	if math.IsInf(result, 0) || math.IsNaN(result) {
		return connect.NewResponse(&calculatorv1.CalculateResponse{
			Result: 0,
			Error:  "计算结果溢出或无效",
		}), nil
	}

	return connect.NewResponse(&calculatorv1.CalculateResponse{
		Result: result,
		Error:  "",
	}), nil
}

// Divide performs division of two numbers
func (s *CalculatorService) Divide(
	ctx context.Context,
	req *connect.Request[calculatorv1.CalculateRequest],
) (*connect.Response[calculatorv1.CalculateResponse], error) {
	if req.Msg.B == 0 {
		return connect.NewResponse(&calculatorv1.CalculateResponse{
			Result: 0,
			Error:  "除数不能为零",
		}), nil
	}

	result := req.Msg.A / req.Msg.B
	
	if math.IsInf(result, 0) || math.IsNaN(result) {
		return connect.NewResponse(&calculatorv1.CalculateResponse{
			Result: 0,
			Error:  "计算结果溢出或无效",
		}), nil
	}

	return connect.NewResponse(&calculatorv1.CalculateResponse{
		Result: result,
		Error:  "",
	}), nil
}
