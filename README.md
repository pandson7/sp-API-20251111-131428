# Product Specifications API

A serverless Product Specifications API built with AWS services that provides flexible JSON schemas for product data through RESTful endpoints.

## Architecture Overview

This project implements a serverless architecture using:

- **API Gateway**: REST API with CORS configuration for web client access
- **Lambda Functions**: Two Node.js 22.x functions for efficient data retrieval
- **DynamoDB**: NoSQL database with provisioned billing and auto-scaling
- **IAM**: Least privilege security model with dedicated roles and policies

## Project Structure

```
├── cdk-app/                    # AWS CDK Infrastructure as Code
│   ├── lib/                    # CDK stack definitions
│   ├── bin/                    # CDK app entry point
│   ├── test/                   # Infrastructure tests
│   └── package.json            # CDK dependencies
├── generated-diagrams/         # Architecture diagrams
├── pricing/                    # Cost analysis and estimates
├── specs/                      # Requirements and design documents
├── seed-data.js               # Sample data for DynamoDB
├── jira-stories-summary.md    # Development stories and tasks
└── PROJECT_SUMMARY.md         # Detailed project summary
```

## Features

- **RESTful API**: Clean endpoints for product data access
- **Serverless Architecture**: Auto-scaling and cost-effective
- **CORS Support**: Ready for web application integration
- **Flexible Schema**: JSON-based product specifications
- **Infrastructure as Code**: Fully automated deployment with AWS CDK
- **Cost Optimized**: Provisioned billing with auto-scaling capabilities

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- AWS CLI configured with appropriate permissions
- AWS CDK CLI installed globally

### Installation

1. Clone the repository
2. Navigate to the CDK app directory:
   ```bash
   cd cdk-app
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Deploy the infrastructure:
   ```bash
   cdk deploy
   ```

### Seeding Data

After deployment, run the seed script to populate the DynamoDB table:
```bash
node seed-data.js
```

## API Endpoints

The API provides endpoints for:
- Retrieving product specifications
- Querying products by various criteria
- Flexible JSON response formats

Detailed API documentation is available in the `specs/` directory.

## Cost Analysis

Comprehensive pricing analysis is available in the `pricing/` directory, including:
- Monthly cost estimates
- Usage-based scaling scenarios
- Cost optimization recommendations

## Architecture Diagrams

Visual representations of the system architecture are available in the `generated-diagrams/` directory, including:
- High-level system overview
- Detailed component interactions
- Data flow diagrams

## Development

The project follows AWS best practices for:
- Security (IAM least privilege)
- Scalability (auto-scaling configurations)
- Monitoring (CloudWatch integration)
- Cost optimization (provisioned billing)

## Contributing

Please refer to the development stories in `jira-stories-summary.md` for planned enhancements and current development priorities.

## License

This project is part of the Echo Architect system for automated AWS architecture generation.
