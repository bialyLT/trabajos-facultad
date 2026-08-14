# Definimos la imagen principal a partir de la cual se va a construir el proyecto
FROM node:latest

# Definimos el directorio de trabajo
WORKDIR /app

# Copiamos el proyecto de Nodejs creado al directorio de trabajo
COPY . /app

# Ejecutamos el comando npm install para que se instalen las dependencias del proyecto
# que se encuentran definidas en el archivo package.json
RUN npm install

# Exponemos el puerto en el cual la aplicacion debera ejecutarse
EXPOSE 3000

# Ingresamos los comandos de ejecucion para levantar el servidor de node 
CMD ["npm", "start"]