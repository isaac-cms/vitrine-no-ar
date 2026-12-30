const lista = document.querySelector('#lista');
const aviso = document.querySelector('#aviso');
const contador = document.querySelector('#contador');
const toast = document.querySelector('#toast');

const sacola = document.querySelector('#sacola');
const sacolaItens = document.querySelector('#sacola-itens');

// Produtos recebidos da API e quantidade de cada um no carrinho ({ id: quantidade }).
let catalogo = [];
let carrinho = lerCarrinho();

function lerCarrinho() {
  try {
    return JSON.parse(localStorage.getItem('carrinhoVitrine')) || {};
  } catch (erro) {
    return {};
  }
}

function salvarCarrinho() {
  try {
    localStorage.setItem('carrinhoVitrine', JSON.stringify(carrinho));
  } catch (erro) {}
}

// Só conta produtos que ainda existem no catálogo.
function itensDoCarrinho() {
  return catalogo.filter(function (produto) {
    return carrinho[produto.id] > 0;
  });
}

function mudarQuantidade(id, diferenca) {
  carrinho[id] = (carrinho[id] || 0) + diferenca;
  if (carrinho[id] <= 0) {
    delete carrinho[id];
  }
  salvarCarrinho();
  desenharCarrinho();
}

function criarBotao(acao, produto, texto, rotulo) {
  return '<button type="button" data-acao="' + acao + '" data-id="' + produto.id + '" aria-label="' +
    escapar(rotulo + ' ' + produto.title) + '">' + texto + '</button>';
}

function desenharCarrinho() {
  const itens = itensDoCarrinho();
  const quantidade = itens.reduce(function (soma, produto) {
    return soma + carrinho[produto.id];
  }, 0);
  const total = itens.reduce(function (soma, produto) {
    return soma + produto.price * carrinho[produto.id];
  }, 0);

  contador.textContent = quantidade;
  document.querySelector('#carrinho').setAttribute('aria-label', 'Abrir carrinho, ' + quantidade + (quantidade === 1 ? ' item' : ' itens'));
  document.querySelector('#sacola-vazia').hidden = quantidade > 0;
  document.querySelector('#sacola-fim').hidden = quantidade === 0;
  document.querySelector('#sacola-total').textContent = formatarPreco(total);

  sacolaItens.innerHTML = itens.map(function (produto) {
    return '<li>' +
      '<img src="' + escapar(produto.image) + '" alt="">' +
      '<div class="sacola__dados">' +
        '<strong>' + escapar(produto.title) + '</strong>' +
        '<span>' + formatarPreco(produto.price * carrinho[produto.id]) + '</span>' +
        '<div class="sacola__quantidade">' +
          criarBotao('menos', produto, '&minus;', 'Diminuir') +
          '<span>' + carrinho[produto.id] + '</span>' +
          criarBotao('mais', produto, '+', 'Aumentar') +
          criarBotao('remover', produto, 'Remover', 'Remover') +
        '</div>' +
      '</div>' +
    '</li>';
  }).join('');
}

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
  catalogo = produtos;
  desenharCarrinho();
  aviso.textContent = '';
  produtos.forEach(function (produto, i) {
    lista.innerHTML += '<article class="cartao">' +
      '<div class="cartao__foto">' +
        (i === 0 ? '<span class="cartao__selo">Mais vendido</span>' : '') +
        '<img src="' + escapar(produto.image) + '" alt="' + escapar(produto.title) + '" loading="lazy">' +
        '<button class="btn cartao__add" type="button" data-id="' + produto.id + '">Adicionar ao carrinho</button>' +
      '</div>' +
      '<div class="cartao__info">' +
        '<h3>' + escapar(produto.title) + '</h3>' +
        '<p class="cartao__preco">' + formatarPreco(produto.price) + '</p>' +
        '<p class="cartao__parcela">ou 3x de ' + formatarPreco(produto.price / 3) + ' sem juros</p>' +
      '</div>' +
    '</article>';
  });
}

lista.addEventListener('click', function (evento) {
  const botao = evento.target.closest('.cartao__add');
  if (!botao) return;
  const produto = catalogo.find(function (item) {
    return String(item.id) === botao.dataset.id;
  });
  mudarQuantidade(produto.id, 1);
  avisar('Adicionado: ' + produto.title);
});

document.querySelector('#carrinho').addEventListener('click', function () {
  sacola.showModal();
});

document.querySelector('#fechar-sacola').addEventListener('click', function () {
  sacola.close();
});

// Clicar fora do painel também fecha.
sacola.addEventListener('click', function (evento) {
  if (evento.target === sacola) sacola.close();
});

sacolaItens.addEventListener('click', function (evento) {
  const botao = evento.target.closest('[data-acao]');
  if (!botao) return;
  const id = botao.dataset.id;
  const acao = botao.dataset.acao;
  const diferenca = { mais: 1, menos: -1, remover: -carrinho[id] }[acao];
  mudarQuantidade(id, diferenca);

  // A lista foi redesenhada: devolve o foco para quem usa o teclado.
  const mesmoBotao = sacolaItens.querySelector('[data-acao="' + acao + '"][data-id="' + id + '"]');
  (mesmoBotao || document.querySelector('#fechar-sacola')).focus();
});

document.querySelector('#finalizar').addEventListener('click', function () {
  carrinho = {};
  salvarCarrinho();
  desenharCarrinho();
  sacola.close();
  avisar('Compra simulada! Nada foi cobrado.');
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
