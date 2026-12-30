const produtos = [
  {
    id: 1,
    title: 'Caneca do programador',
    price: 39.9,
    image: '/imagens/caneca.svg'
  },
  {
    id: 2,
    title: 'Camiseta Olá, mundo',
    price: 59.9,
    image: '/imagens/camiseta.svg'
  }
];

export function GET() {
  return Response.json(produtos);
}