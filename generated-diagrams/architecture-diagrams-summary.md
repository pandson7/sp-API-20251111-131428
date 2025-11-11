# AWS Architecture Diagrams - Product Specifications API

## Overview
Generated AWS Architecture Diagrams for the Product Specifications API system based on the technical design specifications.

## Generated Diagrams

### 1. Basic Architecture Diagram
**File:** `sp-api-architecture.png`
**Description:** Simple overview of the core components and data flow
- Client → API Gateway → Lambda Functions → DynamoDB
- Shows the two main endpoints: GET /products and GET /products/{id}

### 2. Detailed Architecture Diagram  
**File:** `sp-api-detailed-architecture.png`
**Description:** Comprehensive view including security, monitoring, and operational aspects
- Includes IAM roles and permissions
- Shows CloudWatch logging integration
- Displays security relationships and data flow patterns

## Architecture Components Visualized

### API Layer
- **API Gateway**: REST API with CORS enabled for HTTP endpoint management

### Compute Layer
- **Lambda Functions**: 
  - `getProducts` - Handles retrieval of all products
  - `getProductById` - Handles retrieval of specific product by ID
  - Runtime: Node.js 18.x

### Data Layer
- **DynamoDB Table**: ProductSpecifications table with on-demand billing
- **Primary Key**: productId (String)

### Security & Permissions
- **IAM Role**: Lambda execution role with DynamoDB access permissions
- **Least Privilege**: Functions only have necessary DynamoDB permissions

### Monitoring
- **CloudWatch Logs**: Centralized logging for Lambda functions

## Key Design Patterns Illustrated

1. **Serverless Architecture**: API Gateway + Lambda + DynamoDB
2. **RESTful API Design**: Clear endpoint structure for resource access
3. **Security Best Practices**: IAM roles with minimal required permissions
4. **Monitoring Integration**: CloudWatch logging for operational visibility

## File Locations
- Basic Diagram: `/home/pandson/echo-architect-artifacts/sp-API-20251111-131428/generated-diagrams/generated-diagrams/sp-api-architecture.png`
- Detailed Diagram: `/home/pandson/echo-architect-artifacts/sp-API-20251111-131428/generated-diagrams/generated-diagrams/sp-api-detailed-architecture.png`

## Technical Specifications Covered
- ✅ API Gateway REST API configuration
- ✅ Lambda function architecture (Node.js 18.x)
- ✅ DynamoDB table design with on-demand billing
- ✅ IAM security model
- ✅ CloudWatch monitoring integration
- ✅ CORS configuration for web clients
- ✅ RESTful endpoint structure

Generated on: 2025-11-11T13:18:16.772-05:00
