const fs = require('fs').promises;
const path = require('path');
//const caminhoArquivo = path.resolve(__dirname,'..','teste.txt');
const caminhoArquivo = path.resolve(__dirname,'..','teste.json');

const pessoas = [
    {nome: 'Robson'},
    {nome: 'Annelisa'},
    {nome: 'Esther'},
    {nome: 'Luísa'},
    {nome: 'Rosa'},

];

const json  = JSON.stringify(pessoas,'', 2);

//fs.writeFile(caminhoArquivo, 'Frase 1', {flag:'w', encoding: 'utf8'});
//fs.writeFile(caminhoArquivo, 'Frase 1\n', {flag:'a', encoding: 'utf8'});
fs.writeFile(caminhoArquivo, json, {flag:'w', encoding: 'utf8'});

