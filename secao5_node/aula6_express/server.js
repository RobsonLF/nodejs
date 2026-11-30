const express = require('express');
const app = express();


//
//CRUD - CREATE, READ, UPDATE, DELETE
//         POST,  GET,    PUT, DELETE ==> verbos http


app.get('/', (req, res) => {
    res.send(`
        <form action="/" method="POST">
        Nome: <input type="text" name="nome">
        <button>Enviar</button>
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