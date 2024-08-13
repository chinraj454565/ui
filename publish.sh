#!/bin/bash

git add .
git commit -m "update"
git pull --force
yarn
yarn build

pm2 restart ui