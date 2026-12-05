exports.paginaInicial = (req, res) => {
    res.send(
        `
        <form action="/" method="POST">
            Cliente: <input type="text" name="nome"><br>
            Endereço:<input type="text" name="endereco">
            <button>Enviar</button>
        </form>
        `
    );
};

exports.trataPost = (req, res) => {
    res.send('Rota POST.');
};