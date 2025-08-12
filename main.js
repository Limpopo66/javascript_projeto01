const elementoPrecoTotalCompra = document.getElementById('valor-total-compra');
const precoTicket = 30;
let valorTotalCompra = 0;
let assentosSelecionados = [];



function selecionarCadeira(cadeira) {
  const cadeiraSelecionada = cadeira;
  if(cadeiraSelecionada.classList.contains("ocupado")){
    return;
  }
  if(cadeiraSelecionada.classList.contains("selecionado")){
    cadeiraSelecionada.classList.remove("selecionado");
    assentosSelecionados = assentosSelecionados.filter(id => id !== cadeiraSelecionada.id);
    valorTotalCompra = assentosSelecionados.length * precoTicket;
    atualizarVisualizarPreco();
    return
  }
  cadeiraSelecionada.classList.add("selecionado")
  assentosSelecionados.push(cadeiraSelecionada.id);
  valorTotalCompra = assentosSelecionados.length * precoTicket;
  atualizarVisualizarPreco();

 // console.log(cadeira);
}

function atualizarVisualizarPreco() {
  elementoPrecoTotalCompra.innerText = `€ ${valorTotalCompra}`
   
  //´€ ${valorTotalCompra}´   
}

function finalizarCompra() {
  if(assentosSelecionados.length === 0){
    return;
  }
  for (const id of assentosSelecionados){
    const assentoComprado = document.getElementById(id);
    assentoComprado.classList.remove('selecionado');
    assentoComprado.classList.add('ocupado');
   
  }
  assentosSelecionados = [];
  valorTotalCompra = 0;
  atualizarVisualizarPreco();
}