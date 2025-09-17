#!/bin/bash

# Notes Frontend Deployment Script
# Usage: ./scripts/deploy.sh [environment] [stack-name]

set -e

# Default values
ENVIRONMENT=${1:-prod}
STACK_NAME=${2:-notes-frontend-$ENVIRONMENT}
REGION=${AWS_REGION:-us-east-1}

echo "🚀 Deploying Notes Frontend"
echo "Environment: $ENVIRONMENT"
echo "Stack Name: $STACK_NAME"
echo "Region: $REGION"
echo ""

# Check if AWS CLI is configured
if ! aws sts get-caller-identity >/dev/null 2>&1; then
    echo "❌ AWS CLI is not configured. Please run 'aws configure' first."
    exit 1
fi

# Build the application
echo "📦 Building application..."
npm run build

if [ ! -d "dist" ]; then
    echo "❌ Build failed - dist directory not found"
    exit 1
fi

echo "✅ Build completed successfully"

# Deploy CloudFormation stack
echo "☁️ Deploying infrastructure..."
aws cloudformation deploy \
    --template-file infrastructure/cloudformation.yaml \
    --stack-name $STACK_NAME \
    --parameter-overrides Environment=$ENVIRONMENT \
    --capabilities CAPABILITY_IAM \
    --region $REGION

if [ $? -ne 0 ]; then
    echo "❌ CloudFormation deployment failed"
    exit 1
fi

echo "✅ Infrastructure deployed successfully"

# Get bucket name from CloudFormation outputs
echo "📝 Getting S3 bucket name..."
BUCKET_NAME=$(aws cloudformation describe-stacks \
    --stack-name $STACK_NAME \
    --region $REGION \
    --query 'Stacks[0].Outputs[?OutputKey==`BucketName`].OutputValue' \
    --output text)

if [ -z "$BUCKET_NAME" ]; then
    echo "❌ Could not retrieve bucket name from CloudFormation"
    exit 1
fi

echo "📦 S3 Bucket: $BUCKET_NAME"

# Upload files to S3
echo "📤 Uploading files to S3..."
aws s3 sync dist/ s3://$BUCKET_NAME \
    --delete \
    --cache-control "max-age=31536000" \
    --exclude "*.html" \
    --region $REGION

# Upload HTML files with shorter cache
aws s3 sync dist/ s3://$BUCKET_NAME \
    --delete \
    --cache-control "max-age=0, no-cache, no-store, must-revalidate" \
    --include "*.html" \
    --region $REGION

echo "✅ Files uploaded successfully"

# Get CloudFront distribution ID and invalidate cache
echo "🔄 Invalidating CloudFront cache..."
DISTRIBUTION_ID=$(aws cloudformation describe-stacks \
    --stack-name $STACK_NAME \
    --region $REGION \
    --query 'Stacks[0].Outputs[?OutputKey==`CloudFrontDistributionId`].OutputValue' \
    --output text)

if [ -n "$DISTRIBUTION_ID" ]; then
    aws cloudfront create-invalidation \
        --distribution-id $DISTRIBUTION_ID \
        --paths "/*" \
        --region $REGION > /dev/null
    echo "✅ CloudFront cache invalidated"
else
    echo "⚠️ Could not retrieve CloudFront distribution ID"
fi

# Get website URL
WEBSITE_URL=$(aws cloudformation describe-stacks \
    --stack-name $STACK_NAME \
    --region $REGION \
    --query 'Stacks[0].Outputs[?OutputKey==`WebsiteURL`].OutputValue' \
    --output text)

echo ""
echo "🎉 Deployment completed successfully!"
echo "🌐 Website URL: $WEBSITE_URL"
echo ""
echo "Note: CloudFront propagation may take 5-15 minutes to complete."