#!/bin/bash

cd ~/deployments/bb2-ui

git add .
git commit -m "update"
git pull origin main
yarn
yarn build

pm2 restart bb2-ui-staging