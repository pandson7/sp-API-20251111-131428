# Product Specifications API - AWS Pricing Analysis

## Executive Summary

This document provides a comprehensive cost analysis for the Product Specifications API system built on AWS serverless architecture. The system utilizes API Gateway, Lambda functions, and DynamoDB to provide a scalable and cost-effective solution for managing product specifications.

**Key Cost Components:**
- AWS Lambda (compute and requests)
- Amazon API Gateway (REST API requests)
- Amazon DynamoDB (on-demand storage and operations)

## Architecture Overview

The system consists of:
- **API Gateway**: REST API with 2 endpoints (`GET /products`, `GET /products/{id}`)
- **Lambda Functions**: 2 Node.js 18.x functions (`getProducts`, `getProductById`)
- **DynamoDB Table**: Single table with on-demand billing mode
- **Region**: US East (N. Virginia) - us-east-1

## Pricing Model Analysis

### AWS Lambda Pricing

**Request Pricing:**
- $0.0000002 per request (after free tier)
- Free tier: 1M requests per month for first 12 months

**Compute Pricing (GB-seconds):**
- Tier 1 (0-6B GB-seconds): $0.0000166667 per GB-second
- Tier 2 (6B-15B GB-seconds): $0.0000150000 per GB-second
- Tier 3 (15B+ GB-seconds): $0.0000133334 per GB-second
- Free tier: 400,000 GB-seconds per month for first 12 months

### Amazon API Gateway Pricing

**REST API Requests:**
- First 333M requests/month: $3.50 per million requests
- Next 667M requests/month: $2.80 per million requests
- Next 19B requests/month: $2.38 per million requests
- Over 20B requests/month: $1.51 per million requests

**Note:** Caching is disabled per design specifications, so no caching costs apply.

### Amazon DynamoDB Pricing

**On-Demand Throughput:**
- Read Request Units: $0.125 per million read request units
- Write Request Units: $0.625 per million write request units

**Storage:**
- First 25 GB: Free
- Beyond 25 GB: $0.25 per GB-month

## Usage Scenarios & Cost Calculations

### Scenario 1: Low Usage (Development/Testing)
**Monthly Usage:**
- API Requests: 10,000 requests
- Lambda Invocations: 10,000 (2 functions × 5,000 each)
- Lambda Memory: 512 MB, Average duration: 200ms
- DynamoDB: 8,000 reads, 2,000 writes, 1 GB storage

**Cost Breakdown:**
- **API Gateway**: 10,000 requests × $0.0000035 = $0.035
- **Lambda Requests**: 10,000 requests × $0.0000002 = $0.002
- **Lambda Compute**: 10,000 × 0.5 GB × 0.2s × $0.0000166667 = $0.017
- **DynamoDB Reads**: 8,000 × $0.000000125 = $0.001
- **DynamoDB Writes**: 2,000 × $0.000000625 = $0.001
- **DynamoDB Storage**: Free (under 25 GB)

**Total Monthly Cost: $0.056**
**Annual Cost: $0.67**

### Scenario 2: Medium Usage (Production - Moderate Traffic)
**Monthly Usage:**
- API Requests: 500,000 requests
- Lambda Invocations: 500,000 (2 functions × 250,000 each)
- Lambda Memory: 512 MB, Average duration: 200ms
- DynamoDB: 400,000 reads, 100,000 writes, 5 GB storage

**Cost Breakdown:**
- **API Gateway**: 500,000 requests × $0.0000035 = $1.75
- **Lambda Requests**: 500,000 requests × $0.0000002 = $0.10
- **Lambda Compute**: 500,000 × 0.5 GB × 0.2s × $0.0000166667 = $0.83
- **DynamoDB Reads**: 400,000 × $0.000000125 = $0.05
- **DynamoDB Writes**: 100,000 × $0.000000625 = $0.06
- **DynamoDB Storage**: Free (under 25 GB)

**Total Monthly Cost: $2.79**
**Annual Cost: $33.48**

### Scenario 3: High Usage (Production - High Traffic)
**Monthly Usage:**
- API Requests: 10,000,000 requests
- Lambda Invocations: 10,000,000 (2 functions × 5,000,000 each)
- Lambda Memory: 512 MB, Average duration: 200ms
- DynamoDB: 8,000,000 reads, 2,000,000 writes, 50 GB storage

**Cost Breakdown:**
- **API Gateway**: 10,000,000 requests × $0.0000035 = $35.00
- **Lambda Requests**: 10,000,000 requests × $0.0000002 = $2.00
- **Lambda Compute**: 10,000,000 × 0.5 GB × 0.2s × $0.0000166667 = $16.67
- **DynamoDB Reads**: 8,000,000 × $0.000000125 = $1.00
- **DynamoDB Writes**: 2,000,000 × $0.000000625 = $1.25
- **DynamoDB Storage**: (50 - 25) GB × $0.25 = $6.25

**Total Monthly Cost: $62.17**
**Annual Cost: $746.04**

### Scenario 4: Enterprise Usage (Very High Traffic)
**Monthly Usage:**
- API Requests: 100,000,000 requests
- Lambda Invocations: 100,000,000 (2 functions × 50,000,000 each)
- Lambda Memory: 512 MB, Average duration: 200ms
- DynamoDB: 80,000,000 reads, 20,000,000 writes, 200 GB storage

**Cost Breakdown:**
- **API Gateway**: 100,000,000 requests × $0.0000035 = $350.00
- **Lambda Requests**: 100,000,000 requests × $0.0000002 = $20.00
- **Lambda Compute**: 100,000,000 × 0.5 GB × 0.2s × $0.0000166667 = $166.67
- **DynamoDB Reads**: 80,000,000 × $0.000000125 = $10.00
- **DynamoDB Writes**: 20,000,000 × $0.000000625 = $12.50
- **DynamoDB Storage**: (200 - 25) GB × $0.25 = $43.75

**Total Monthly Cost: $602.92**
**Annual Cost: $7,235.04**

## Cost Optimization Recommendations

### Immediate Optimizations
1. **Lambda Memory Optimization**: Monitor actual memory usage and adjust from 512 MB if lower usage is observed
2. **API Gateway Caching**: Consider enabling caching for frequently accessed product data to reduce Lambda invocations
3. **DynamoDB Query Optimization**: Implement efficient query patterns to minimize read request units

### Long-term Optimizations
1. **Reserved Capacity**: For predictable high-volume workloads, consider DynamoDB reserved capacity
2. **Lambda Provisioned Concurrency**: For consistent low-latency requirements, evaluate provisioned concurrency
3. **CloudFront Integration**: Add CloudFront for global distribution and additional caching layer

### Cost Monitoring
1. **AWS Cost Explorer**: Set up cost monitoring and alerts
2. **CloudWatch Metrics**: Monitor Lambda duration, DynamoDB throttling, and API Gateway errors
3. **Budget Alerts**: Configure budget alerts at 80% and 100% of expected monthly costs

## Free Tier Benefits (First 12 Months)

**AWS Lambda:**
- 1M requests per month
- 400,000 GB-seconds of compute time per month

**Amazon DynamoDB:**
- 25 GB of storage
- 25 read capacity units and 25 write capacity units of provisioned capacity (not applicable for on-demand)

**API Gateway:**
- No free tier for REST API requests

## Assumptions

1. **Lambda Configuration**: 512 MB memory allocation, 200ms average execution time
2. **API Usage Pattern**: 80% GET /products, 20% GET /products/{id}
3. **DynamoDB Operations**: Read-heavy workload (80% reads, 20% writes)
4. **Data Size**: Average item size of 2 KB for DynamoDB
5. **Region**: All services deployed in US East (N. Virginia)
6. **No Data Transfer**: Costs assume minimal data transfer charges
7. **No Additional Features**: No backup, streams, or global tables enabled

## Exclusions

1. **Data Transfer Costs**: Inter-region or internet data transfer charges
2. **CloudWatch Logs**: Log storage and analysis costs
3. **Development Tools**: CDK deployment, testing tools, or CI/CD pipeline costs
4. **Support Plans**: AWS support plan costs
5. **Additional Security**: WAF, Shield, or other security service costs
6. **Monitoring Tools**: Third-party monitoring or APM tools
7. **Backup and Recovery**: DynamoDB backup or point-in-time recovery costs

## Summary Table

| Scenario | Monthly Requests | Monthly Cost | Annual Cost | Cost per 1K Requests |
|----------|------------------|--------------|-------------|---------------------|
| Low Usage | 10,000 | $0.056 | $0.67 | $0.0056 |
| Medium Usage | 500,000 | $2.79 | $33.48 | $0.0056 |
| High Usage | 10,000,000 | $62.17 | $746.04 | $0.0062 |
| Enterprise | 100,000,000 | $602.92 | $7,235.04 | $0.0060 |

## Conclusion

The serverless architecture provides excellent cost efficiency, especially for variable workloads. The pay-per-use model ensures costs scale directly with usage, making it ideal for both development and production environments. The cost per 1,000 requests remains consistently low across all usage scenarios, demonstrating the cost-effectiveness of the chosen architecture.

For production deployments, monitoring and optimization should be implemented to ensure optimal cost performance as usage patterns become established.

---
*Analysis Date: November 11, 2025*  
*Region: US East (N. Virginia)*  
*Currency: USD*  
*Pricing Model: On-Demand*
