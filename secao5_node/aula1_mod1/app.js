const { Pessoa } = require('./mod1');
const axios = require('axios');

const p1 = new Pessoa('Robson');
console.log(p1);

axios('https://www.otaviomiranda.com.br/files/json/pessoas.json')
.then(Response => console.log(Response.data))
.catch(e => console.log(e))


/*const { nome, sobrenome, falaNome } = require('./mod1');

console.log(falaNome());

/*
const mod1 = require('./mod1');

console.log(mod1.falaNome());
*/