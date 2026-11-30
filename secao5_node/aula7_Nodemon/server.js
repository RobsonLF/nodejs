const express = require('express');
const app = express();


//instalar o Nodemon --> npm install nodemon --save-dev
//Executando o nodemon --> npx nodemon arquivo.js
//

//CRUD - CREATE, READ, UPDATE, DELETE
//         POST,  GET,    PUT, DELETE ==> verbos http


app.get('/', (req, res) => {
    res.send(`
        <form action="/" method="POST">
        Cliente: <input type="text" name="nome">
        <button>Enviar Form</button>
        </form>
        `);
});

app.get('/contato', (req, res) =>{
    res.send('Pagina de contatos')
});

app.post('/',(req, res) =>{
    res.send('Formulário Recebido')
});

app.listen(3000, () =>{
    console.log('Acessar http://localhost:3000')
    console.log('Servidor executando na porta 3000.')
});