//superclass
function Conta(agencia, conta,saldo){
    this.agencia = agencia;
    this.conta = conta;
    this.saldo = saldo;
}

Conta.prototype.sacar = function(valor){
    if (this.saldo < valor){
        console.log(`Saldo insuficiente: R$ ${this.saldo.toFixed(2)}`)
    
        return;
    } 
    this.saldo -= valor;
    this.verSaldo();
};
Conta.prototype.depositar = function(valor){
    this.saldo += valor;
    this.verSaldo();

};
Conta.prototype.verSaldo = function(){
    console.log(
        `Ag./Conta: ${this.agencia}/${this.conta} | ` +
        `Saldo: R$ ${this.saldo.toFixed(2)}`
    );
};

const conta1 = new Conta(11,22,10);
//console.log(conta1);
conta1.depositar(100);
conta1.sacar(115)
