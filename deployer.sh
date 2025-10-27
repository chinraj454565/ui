#!/bin/bash
git pull

yarn install

DIST_DIR=temp yarn build

if [ ! -d "temp" ]; then
  echo '\033[31m temp Directory not exists!\033[0m'  
  exit 1;
fi


rm -rf .next

mv temp .next

pm2 reload ecosystem.config.js --update-env

echo "Deploy done."