#!/usr/bin/env bash
set -euo pipefail

: "${PROFILE_DOCUMENTS_BUCKET:?Set PROFILE_DOCUMENTS_BUCKET to the stack BucketName output}"
: "${PROFILE_DOCUMENTS_DISTRIBUTION:?Set PROFILE_DOCUMENTS_DISTRIBUTION to the stack DistributionId output}"

cd "$(dirname "${BASH_SOURCE[0]}")/.."

cache_control='public, max-age=300, s-maxage=3600, stale-while-revalidate=86400'

upload_document() {
  aws s3api put-object --no-cli-pager \
    --bucket "$PROFILE_DOCUMENTS_BUCKET" \
    --key "$1" \
    --body "$2" \
    --content-type "$3" \
    --cache-control "$cache_control" \
    --query ETag --output text
}

for source in .generated/profile/llms.txt .generated/profile/index.md public/robots.txt public/sitemap.xml; do
  if [[ ! -s "$source" ]]; then
    printf 'Missing %s. Run npm run generate:profile first.\n' "$source" >&2
    exit 1
  fi
done

upload_document llms.txt .generated/profile/llms.txt 'text/plain; charset=utf-8'
upload_document index.md .generated/profile/index.md 'text/markdown; charset=utf-8'
upload_document robots.txt public/robots.txt 'text/plain; charset=utf-8'
upload_document sitemap.xml public/sitemap.xml 'application/xml; charset=utf-8'

aws cloudfront create-invalidation --no-cli-pager \
  --distribution-id "$PROFILE_DOCUMENTS_DISTRIBUTION" \
  --paths /llms.txt /index.md /robots.txt /sitemap.xml \
  --query Invalidation.Id --output text
