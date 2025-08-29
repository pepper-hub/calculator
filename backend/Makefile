# Makefile for calculator backend

.PHONY: gen clean build test run

# Generate protobuf and Connect code
gen:
	@echo "Generating protobuf and Connect code..."
	@mkdir -p gen
	@protoc --go_out=gen --go_opt=paths=source_relative \
		--connect-go_out=gen --connect-go_opt=paths=source_relative \
		proto/calculator/v1/calculator.proto

# Clean generated files
clean:
	@echo "Cleaning generated files..."
	@rm -rf gen/

# Build the application
build: gen
	@echo "Building application..."
	@go build -o main cmd/server/main.go

# Run tests
test: gen
	@echo "Running tests..."
	@go test ./...

# Run the server
run: gen
	@echo "Starting server..."
	@go run cmd/server/main.go

# Install dependencies
deps:
	@echo "Installing dependencies..."
	@go mod tidy
