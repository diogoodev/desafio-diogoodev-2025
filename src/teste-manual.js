import { AbrigoAnimais } from './abrigo-animais.js';

console.log('Teste 1: Animal inválido');
const resultado1 = new AbrigoAnimais().encontraPessoas(
  'CAIXA,RATO',
  'RATO,BOLA',
  'Lulu'
);
console.log(resultado1);
console.log('------------------------------');

console.log('Teste 2: Dois animais');
const resultado2 = new AbrigoAnimais().encontraPessoas(
  'RATO,BOLA',
  'RATO,NOVELO',
  'Rex,Fofo'
);
console.log(resultado2);
console.log('------------------------------');

console.log('Teste 3: Quatro animais com brinquedos intercalados');
const resultado3 = new AbrigoAnimais().encontraPessoas(
  'BOLA,LASER',
  'BOLA,NOVELO,RATO,LASER',
  'Mimi,Fofo,Rex,Bola'
);
console.log(resultado3);
console.log('------------------------------');

console.log('Teste 4: Teste com o Loco (regra especial)');
const resultado4 = new AbrigoAnimais().encontraPessoas(
  'SKATE,RATO,BOLA',
  'RATO,SKATE',
  'Loco,Rex'
);
console.log(resultado4);
console.log('------------------------------');
