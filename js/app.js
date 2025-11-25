let totalGeral = 0;
let campoTotal = document.getElementById('valor-total') // valor total dos itens no carrinho
let carrinho = document.getElementById('lista-produtos'); // lista carrinho
carrinho.innerHTML = ''; // inicia o programa com o carrinho vazio
campoTotal.innerHTML = 'R$ 0'; // inicia o programa com o total do carrinho em 0 Reais
document.getElementById('produto').value = ''; // inicia o programa com o nome do produto vazio


function adicionar(){
// recuperar valores: nome do produto, quantidade e preço
let produto = document.getElementById('produto').value;
let NomeProduto = produto.split('-')[0]
let ValorProduto = produto.split('R$')[1];
let quantidade = document.getElementById('quantidade').value;

//calcular o preço e subtotal
let subtotal = quantidade * ValorProduto;

//adicionar ao carriho
if (produto ==''){
alert ('selecione um item válido');
carrinho.innerHTML = ''; 
campoTotal.innerHTML = 'R$ 0';

} else if (quantidade < 1){
alert ('Digite uma quantidade maior que zero');
carrinho.innerHTML = ''; 
campoTotal.innerHTML = 'R$ 0';

} else if (quantidade == ''){
alert ('Digite um valor para a quantidade do produto');
carrinho.innerHTML = ''; 
campoTotal.innerHTML = 'R$ 0';
}



carrinho.innerHTML = carrinho.innerHTML + `<section class="carrinho__produtos__produto"><span class="texto-azul">${quantidade}x</span> ${NomeProduto} <span class="texto-azul">R$${subtotal}</span></section>`;

//atualizar o valor total
totalGeral = totalGeral + subtotal;

let campoTotal = document.getElementById('valor-total')
campoTotal.innerHTML = `R$ ${totalGeral}`;
document.getElementById('quantidade').value = '';
document.getElementById('produto').value = '';
}


function limpar(){
// limpa o carrinho e zera o valor total
carrinho.innerHTML = '';
campoTotal.innerHTML = '';
quantidade.value = '';
document.getElementById('produto').value = '';
}