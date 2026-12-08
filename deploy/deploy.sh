#!/usr/bin/env bash
# Usage: S3_BUCKET=my-bucket CF_DIST_ID=EXXXX npm run deploy
set -euo pipefail
: "${S3_BUCKET:?Set S3_BUCKET}"
npm run build
# Hashed assets: cache for a year. index.html: never cache, so releases show up instantly.
aws s3 sync dist/ "s3://$S3_BUCKET" --delete --exclude index.html \
  --cache-control "public,max-age=31536000,immutable"
aws s3 cp dist/index.html "s3://$S3_BUCKET/index.html" \
  --cache-control "no-cache,no-store,must-revalidate" --content-type "text/html"
if [ -n "${CF_DIST_ID:-}" ]; then
  aws cloudfront create-invalidation --distribution-id "$CF_DIST_ID" --paths "/index.html" >/dev/null
fi
echo "Deployed to s3://$S3_BUCKET"
