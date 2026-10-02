#!/bin/bash
# NovaCare AI - Zoho Catalyst Automated Production Deployment Script

echo "🚀 Packaging NovaCare AI Frontend & Serverless Functions for Zoho Catalyst..."

cd ../frontend
npm run build

echo "📦 Deploying DataStore Schemas, Functions, and Static Client to Catalyst Cloud..."
catalyst deploy --only functions,client,datastore

echo "✅ NovaCare AI Deployment Completed Successfully!"
