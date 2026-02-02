# AWS Serverless Event Platform

Backend platform built with AWS Serverless, TypeScript, DDD and Event-Driven Architecture.

## Architecture Overview

- API Gateway + Lambda (Node.js / TypeScript)
- Event-Driven communication (SNS, SQS, Kafka)
- Infrastructure as Code using AWS CDK
- Domain-Driven Design for business logic
- Observability with CloudWatch
- Automated testing with Jest

## Project Structure

- `packages/order-api` – HTTP entrypoint
- `packages/order-processor` – async event processing
- `packages/shared` – domain, events and shared logic
- `infra/cdk` – AWS infrastructure

## Goal

This project is a hands-on platform to master AWS Serverless backend development, focusing on real-world patterns, scalability, resilience and observability.