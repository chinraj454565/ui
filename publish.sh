#!/bin/bash

cd /var/www/ui

git add .
git commit -m "update"
git pull origin main
yarn
yarn build

pm2 restart ui