alert('Boas vindas ao nosso site!');

let nome = 'Lua';
let idade = 25;
let numeroDeVendas = 50;
alert('Erro! Preencha todos os campos');
let mensagemDeErro = 'Erro! Preencha todos os campos';
let nomeUsuario = prompt('Digite seu nome:');
let idadeUsuario = prompt('Digite sua idade:');
if (idadeUsuario >= 18) {
  alert('Pode tirar a habilitação.');
} else {
  alert('Não pode tirar a habilitação.');
}