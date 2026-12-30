# Vitrine no ar

Loja de demonstração feita com **HTML, CSS e JavaScript puro**, que busca os produtos em uma **API própria**.

🔗 **Site:** https://vitrine-no-ar-omega.vercel.app

## O que tem
- API em `api/produtos.js`, que devolve a lista de produtos em JSON
- Página que consome a API com `fetch`, com aviso de carregamento e mensagem de erro
- Carrinho que abre em um painel, com quantidade, remoção e total, salvo no navegador
- Notificações na tela
- Formulário de e-mail com validação do navegador
- Textos vindos da API escapados antes de entrar na página

## Estrutura

```text
.
├── api/
│   └── produtos.js   # rota GET /api/produtos
├── imagens/          # ilustrações dos produtos
├── index.html
├── script.js
└── style.css
```

## Como rodar
A rota usa o formato de funções da [Vercel](https://vercel.com/docs/functions). Com a CLI da Vercel instalada, rode `vercel dev` na pasta do projeto. Se o `index.html` for aberto direto no navegador, a página aparece, mas os produtos não carregam.

## Observação
É um projeto de estudo: produtos, preços, ofertas e condições de entrega são fictícios, e a página avisa isso no topo. A compra é simulada, o carrinho fica salvo só no navegador e o formulário não envia dados.
