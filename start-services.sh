#!/bin/bash

echo "Starting Microservices Project..."

# Build all modules
echo "Building all modules..."
mvn clean install -DskipTests

# Start services in order
echo "Starting Eureka Server..."
mvn spring-boot:run -pl eureka-server &

echo "Waiting for Eureka Server to start..."
sleep 30

echo "Starting Auth Service..."
mvn spring-boot:run -pl auth-service &

echo "Starting User Service..."
mvn spring-boot:run -pl user-service &

echo "Starting Product Service..."
mvn spring-boot:run -pl product-service &

echo "Starting Order Service..."
mvn spring-boot:run -pl order-service &

echo "Starting Payment Service..."
mvn spring-boot:run -pl payment-service &

echo "Starting Notification Service..."
mvn spring-boot:run -pl notification-service &

echo "Waiting for services to register..."
sleep 60

echo "Starting API Gateway..."
mvn spring-boot:run -pl api-gateway &

echo "All services started!"
echo "API Gateway: http://localhost:8080"
echo "Eureka Dashboard: http://localhost:8761"
echo ""
echo "Press Ctrl+C to stop all services"
