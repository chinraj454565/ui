FROM node:20-alpine3.20

WORKDIR /usr/src/app

COPY package.json yarn.lock ./
COPY .env.local ./

RUN yarn install --frozen-lockfile

COPY . .

RUN yarn build

EXPOSE 3001

CMD ["yarn", "start"]
