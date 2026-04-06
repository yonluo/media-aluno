
let nota1 = parseFloat(prompt("Digite a primeira nota:"));
let nota2 = parseFloat(prompt("Digite a segunda nota:"));
let nota3 = parseFloat(prompt("Digite a terceira nota:"));
let frequencia = parseFloat(prompt("Digite a frequência (%):"));

let media = (nota1 + nota2 + nota3) / 3;

let situacao;

if (frequencia < 75) {
    situacao = "Reprovado por frequência";
} else if (media >= 7) {
    situacao = "Aprovado";
} else if (media >= 4) {
    situacao = "Recuperação";
} else {
    situacao = "Reprovado por nota";
}

alert("Média: " + media.toFixed(2) + "\nSituação: " + situacao);