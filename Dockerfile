FROM node:26-alpine
ENV NODE_ENV=production
WORKDIR /app
COPY --chown=node:node server.js index.html ./
COPY --chown=node:node fonts ./fonts
USER node
EXPOSE 3000
CMD ["node", "server.js"]
