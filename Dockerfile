#Definir uma imagem Node Js para o projeto
FROM node:24.21.0-alpine

#Definir uma pasta de trabalho do projeto
WORKDIR /app

#Copiar o arquivo com bibliotecas do Node.JS
COPY package*.json ./

#Instalar as depedencias do projeto
RUN npm install

#Copiar o restante dos arquivos
COPY . .

#Expor a porta de acesso ao conteiner
EXPOSE 3000

#Executar comando para iniciar a aplicação
CMD ["npm", "run", "start"]