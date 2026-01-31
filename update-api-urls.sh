#!/bin/bash

# Script to update API URLs from localhost to production
# Usage: ./update-api-urls.sh https://your-backend-url.onrender.com

if [ -z "$1" ]; then
    echo "❌ Error: Please provide your backend URL"
    echo "Usage: ./update-api-urls.sh https://your-backend-url.onrender.com"
    exit 1
fi

BACKEND_URL=$1

echo "🔄 Updating API URLs to: $BACKEND_URL"
echo ""

# Update login.js
echo "📝 Updating frontend/js/login.js..."
sed -i '' "s|http://localhost:5001|$BACKEND_URL|g" frontend/js/login.js

# Update catalog.js
echo "📝 Updating frontend/js/catalog.js..."
sed -i '' "s|http://localhost:5001|$BACKEND_URL|g" frontend/js/catalog.js

# Update product-details.js
echo "📝 Updating frontend/js/product-details.js..."
sed -i '' "s|http://localhost:5001|$BACKEND_URL|g" frontend/js/product-details.js

# Update signup.html
echo "📝 Updating frontend/signup.html..."
sed -i '' "s|http://localhost:5001|$BACKEND_URL|g" frontend/signup.html

echo ""
echo "✅ All API URLs updated successfully!"
echo "🚀 You can now deploy your frontend to Vercel"
echo ""
echo "Next steps:"
echo "1. Commit and push changes: git add . && git commit -m 'Update API URLs' && git push"
echo "2. Deploy to Vercel: cd frontend && vercel"
