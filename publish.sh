#!/bin/bash

git add .
git commit -m "update" --force
git pull
yarn
yarn build

pm2 restart ui