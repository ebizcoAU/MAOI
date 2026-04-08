#!/bin/bash
# deploy.sh — build and push to maoi.antifake.vn

set -e

echo "▶ Building..."
npm run build

echo "▶ Uploading to server..."
rsync -avz --delete out/ vincep@ebizco.com.au:/var/www/clients/client1/web51/web/

echo "▶ Fixing permissions..."
ssh vincep@auzora01 "chown -R web51:client1 /var/www/clients/client1/web51/web/ && chmod -R 755 /var/www/clients/client1/web51/web/"

echo "✅ Done — https://maoi.antifake.vn"