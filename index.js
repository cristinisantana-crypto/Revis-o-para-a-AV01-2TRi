//Revisão de Arrays
console.log('----------EX1-----');
let frutas = ['maçã', 'banana', 'pera', 'uva', 'morango'];
//exibindo o array copleto
console.log(frutas);

//exibindo a primeira fruta do array
console.log('A primeira fruta é:', frutas[0]);

//exibindo a ultima fruta do array
console.log('A ultima frutas é:'[4]);

//exibindo a quantidade de frutas do array
console.log('O total de frutas é:', frutas.length);

console.log('--------EX2-----');
let cidades = ['Nova Londrina', 'Loanda', 'Paranavai', 'Maringa', 'Marilena'];
//exibindo todas as cidades
console.log(cidades);
console.log('A cidade da na posição 2 é:', cidades[1]);
console.log('A quantidade de cidades é:', cidades.length);

console.log('-----EX3----');
let numeros = [1, 2, 3, 4, 5];
console.log('O primeiro numero é:', numeros[0]);
console.log('O ultimo numero é', numeros[4]);
console.log('O total de numeros é', numeros.length);

//--------OBJETOS---------------------
let aluno = {
  nome: 'Cristini',
  idade: 17,
  curso: 'TDS',
};

console.log(aluno);
console.log('O nome do aluno é:', aluno.nome);
console.log('A idade do aluno é:', aluno.idade);
console.log('O crso do aluno é:', aluno.curso);

//-------Objeto 2-------

let cidade = {
  nome: 'Nova Londrina',
  estado: 'Parana',
  habitantes: 11000,
};
console.log(cidade);
console.log('A cidade é:', cidade.nome);
cosole.log('Se encontra no estado do:', cidade.estado);
console.log('Ha pelo menos:', cidade.habitantes);
