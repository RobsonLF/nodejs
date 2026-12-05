# Configurações do NPM

1. Iniciar o npm dentro da pasta do projeto
   1. ```Shell
      npm init -y
      npm install
      ```
2. Instalando o express no projeto
   1. ```Shell
      npm install express
      npm install nodemon --save-dev
      ```
3. Mudando o express de dependencies para dev dependencies
   1. ```Shell
      npm install express --save-dev
      ```
4. Voltar o express para dependencies
   1. ```Shell
      npm install express --save-prod
      ```
5. Mudar a versão da express
   1. ```Shell
      npm install express@2.1.0
      ```
6. Atualizar o express
   1. ```Shell
      npm update
      ```
7. Desinstalar o express
   1. ```Shell
      npm uninstall express
      ```
8. Listar Dependencias
   1. ```Shell
      npm ls
      ```
9. Verificar quais pacotes estão desatualizados
   1. npm outdated

# Configuração de um Projeto do Zero

1. Inicia o npm na pasta do projeto
   1. ```Shell
      npm init -y
      npm install
      ```
2. Instalando pacotes inportantes:
   1. ```Shell
      npm install express
      npm install nodemon --save-dev
      npm install ejs
      ```
3. Criar os Arquivos e pastas necessários
4. Configura o arquivo package.json para iniciar o nodemon com o comando start no terminal. Acrescenta no JSON a linha com o st
   1. ```JSON
        "scripts": {
          "test": "echo \"Error: no test specified\" && exit 1",
          "start": "nodemon server.js"
        },
      ```
5. Inicia o servidor
   1. ```Shell
      npm start
      ```

# Estrutura de pastas

```Shell
PastaProjeto
|_frontend
|  |_assets
|  |  |_css
|  |  |  |_style.css  
|  |  |_img
|  |_main.js
|_public
|  |_assets
|  |  |_js
|  |  |  |_bundle.js
|  |  |  |_bundle.js.map
|_src
|  |_controllers
|  |  |_ArquivosControllers.js
|  |  |_ArquivosControllers1.js
|  |_views
|  |  |_index.ejs
|  |  |_Pagina1.ejs
|_package-lock.json
|_package.json
|_routes.js
|_server.js
```

## Depois de organizar a pasta do projeto

1. Add as dependencias no arquivo package.json
2. Instala as dependencias
   1. ```Shell
      npm install
      ```
3. Inicia o nodemon
   1. ```Shell
      npm start
      ```
