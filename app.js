// Executar: node app.js 10 20 30

function ehNumeroValido(n) {
  return !Number.isNaN(n) && Number.isFinite(n);
}

function somaNumeros(valores) {
  let total = 0;
  for (let i = 0; i < valores.length; i++) {
    const n = Number(valores[i]);
    if (!ehNumeroValido(n)) {
      console.log(`Valor ignorado (não numérico): "${valores[i]}"`);
      continue;
    }
    total += n;
  }
  return total;
}

function resumo(valores) {
  const quantidade = valores.length;
  const convertidos = valores.map(Number).filter(ehNumeroValido);
  const soma = convertidos.reduce((acc, n) => acc + n, 0);
  const media = convertidos.length > 0 ? soma / convertidos.length : 0;

  console.log("=== RESUMO ===");
  console.log(`Quantidade de argumentos: ${quantidade}`);
  console.log(`Válidos: ${convertidos.length}`);
  console.log(`Soma: ${soma}`);
  console.log(`Média: ${media}`);
  if (convertidos.length === 0) {
    console.log("Dica: passe números como argumentos. Ex: node app.js 10 20 30");
  }
}

const args = process.argv.slice(2);
if (args.length === 0) {
  console.log("Nenhum número informado. Ex: node app.js 10 20 30");
} else {
  const total = somaNumeros(args);
  console.log(`Total calculado: ${total}`);
}
resumo(args);
console.log("Obrigado por usar o js-contador!");
