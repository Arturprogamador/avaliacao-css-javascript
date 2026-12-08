const formPedido = document.getElementById("form-pedido");
const selectProduto = document.getElementById("produto");
const selectMoagem = document.getElementById("moagem");
const inputQuantidade = document.getElementById("quantidade");
const caixaResultado = document.getElementById("resultado");

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

formPedido.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const precoUnitario = Number(selectProduto.value);
  const nomeProduto = selectProduto.options[selectProduto.selectedIndex].text;
  const moagem = selectMoagem.value;
  const quantidade = Number(inputQuantidade.value);

  // Validação de entrada vazia ou inválida
  if (!precoUnitario) {
    caixaResultado.classList.add("erro");
    caixaResultado.textContent = "Por favor, selecione um lote de café antes de calcular.";
    selectProduto.focus();
    return;
  }

  if (!Number.isInteger(quantidade) || quantidade < 1 || quantidade > 50) {
    caixaResultado.classList.add("erro");
    caixaResultado.textContent = "Informe uma quantidade válida entre 1 e 50 pacotes.";
    inputQuantidade.focus();
    return;
  }

  // Cálculo do pedido e desconto progressivo
  const subtotal = precoUnitario * quantidade;
  const temDesconto = quantidade >= 3;
  const valorDesconto = temDesconto ? subtotal * 0.1 : 0;
  const totalFinal = subtotal - valorDesconto;

  // Atualização do DOM
  caixaResultado.classList.remove("erro");
  caixaResultado.innerHTML = `
    <strong>Resumo do Pedido:</strong><br>
    Item: ${nomeProduto} (${moagem})<br>
    Quantidade: ${quantidade} pacote(s)<br>
    ${temDesconto ? `Desconto (10%): -${formatarMoeda(valorDesconto)}<br>` : ""}
    <strong>Total a pagar: ${formatarMoeda(totalFinal)}</strong>
  `;
});
