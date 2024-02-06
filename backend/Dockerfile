FROM node:18.16.1-alpine3.17
RUN addgroup app && adduser -S -G app app
USER root
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . . 
ENV SOME_ENV=envv123
EXPOSE 5000 
USER app
CMD ["npm", "start"]