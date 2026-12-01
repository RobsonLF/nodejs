const express = require('express');
const app = express();
app.use(express.urlencoded({extended: true}));
app.get ('/', (req, res) => {
    res.send(`
        <form action="/" method="POST">
        Cliente: <input type="text" name="nome">
        <button>Enviar</button>
        </form>
        `);
});
app.post('/', (req, res) => {
    console.log(req.body);
    res.send(`O que foi enviado: ${req.body.nome}`);
});
app.get('/testes/:idUsuarios/:parametro',(req,res) => {
    console.log(req.params);
    console.log(req.query);
    res.send(req.params);
    
});

app.listen(3000, () =>{
    console.log('Acessaar http://localhost:3000');
    console.log('Servidor executado na porta 3000');
});