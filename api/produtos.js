const produtos = [
  {
    id: 1,
    title: 'Caneca do programador',
    price: 39.9,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgo28ZkftL4oz075CwhkAUzeukTfhmyU3g0C2ciB5F6w&s=10'
  },
  {
    id: 2,
    title: 'Camiseta Olá, mundo',
    price: 59.9,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpS2CHZIGqZVsIJKaw5Fo0UgkL4gS_1kvqGA8bEH-yYw&s=10'
  }
];

export function GET() {
  return Response.json(produtos);
}