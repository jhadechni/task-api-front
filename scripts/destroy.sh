#!/bin/bash

# Notes Frontend Destroy Script
# Usage: ./scripts/destroy.sh [environment] [stack-name]

set -e

# Default values
ENVIRONMENT=${1:-prod}
STACK_NAME=${2:-notes-frontend-$ENVIRONMENT}
REGION=${AWS_REGION:-us-east-1}

echo "🗑️ Destroying Notes Frontend Infrastructure"
echo "Environment: $ENVIRONMENT"
echo "Stack Name: $STACK_NAME"
echo "Region: $REGION"
echo ""

# Confirmation prompt
read -p "Are you sure you want to destroy the infrastructure? This action cannot be undone. (y/N): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "❌ Aborted."
    exit 1
fi

# Check if AWS CLI is configured
if ! aws sts get-caller-identity >/dev/null 2>&1; then
    echo "❌ AWS CLI is not configured. Please run 'aws configure' first."
    exit 1
fi

# Check if stack exists
if ! aws cloudformation describe-stacks --stack-name $STACK_NAME --region $REGION >/dev/null 2>&1; then
    echo "❌ Stack $STACK_NAME does not exist in region $REGION"
    exit 1
fi

# Get bucket name before deleting stack
echo "📝 Getting S3 bucket name..."
BUCKET_NAME=$(aws cloudformation describe-stacks \
    --stack-name $STACK_NAME \
    --region $REGION \
    --query 'Stacks[0].Outputs[?OutputKey==`BucketName`].OutputValue' \
    --output text 2>/dev/null || echo "")

# Empty S3 bucket if it exists
if [ -n "$BUCKET_NAME" ]; then
    echo "🗑️ Emptying S3 bucket: $BUCKET_NAME"
    aws s3 rm s3://$BUCKET_NAME --recursive --region $REGION || true
    echo "✅ S3 bucket emptied"
fi

# Delete CloudFormation stack
echo "☁️ Deleting CloudFormation stack..."
aws cloudformation delete-stack \
    --stack-name $STACK_NAME \
    --region $REGION

echo "⏳ Waiting for stack deletion to complete..."
aws cloudformation wait stack-delete-complete \
    --stack-name $STACK_NAME \
    --region $REGION

echo ""
echo "🎉 Infrastructure destroyed successfully!"
echo "All resources have been removed."