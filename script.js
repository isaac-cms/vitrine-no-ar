const lista = document.querySelector('#lista');
const aviso = document.querySelector('#aviso');
const contador = document.querySelector('#contador');
const toast = document.querySelector('#toast');

let itensNoCarrinho = 0;

function formatarPreco(valor) {
  return Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function escapar(texto) {
  const div = document.createElement('div');
  div.textContent = texto;
  return div.innerHTML;
}

function avisar(mensagem) {
  toast.textContent = mensagem;
  toast.classList.add('show');
  clearTimeout(avisar.timer);
  avisar.timer = setTimeout(function () {
    toast.classList.remove('show');
  }, 2200);
}

function mostrarProdutos(produtos) {
  aviso.textContent = '';
  produtos.forEach(function (produto, i) {
    lista.innerHTML += '<article class="cartao">' +
      '<div class="cartao__foto">' +
        (i === 0 ? '<span class="cartao__selo">Mais vendido</span>' : '') +
        '<img src="' + escapar(produto.image) + '" alt="' + escapar(produto.title) + '" loading="lazy">' +
        '<button class="btn cartao__add" type="button" data-nome="' + escapar(produto.title) + '">Adicionar ao carrinho</button>' +
      '</div>' +
      '<div class="cartao__info">' +
        '<h3>' + escapar(produto.title) + '</h3>' +
        '<div class="cartao__estrelas">★★★★★ <small>(4,9)</small></div>' +
        '<p class="cartao__preco">' + formatarPreco(produto.price) + '</p>' +
        '<p class="cartao__parcela">ou 3x de ' + formatarPreco(produto.price / 3) + ' sem juros</p>' +
      '</div>' +
    '</article>';
  });
}

lista.addEventListener('click', function (evento) {
  const botao = evento.target.closest('.cartao__add');
  if (!botao) return;
  itensNoCarrinho += 1;
  contador.textContent = itensNoCarrinho;
  avisar('Adicionado: ' + botao.dataset.nome);
});

document.querySelector('#formulario').addEventListener('submit', function (evento) {
  evento.preventDefault();
  evento.target.reset();
  avisar('Pronto! Você vai receber nossas novidades.');
});

function buscarProdutos() {
  fetch('/api/produtos')
    .then(function (resposta) {
      return resposta.json();
    })
    .then(mostrarProdutos)
    .catch(function () {
      aviso.textContent = 'Não foi possível carregar os produtos agora.';
    });
}

buscarProdutos();
