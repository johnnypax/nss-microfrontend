import * as React from 'react';

type Product = { id: number; name: string; price: number };

const mock: Product[] = [
  { id: 1, name: 'Laptop', price: 1299 },
  { id: 2, name: 'Mouse',  price: 29   },
  { id: 3, name: 'Headset',price: 99   },
];

export default function Widget() {
  const [items] = React.useState<Product[]>(mock);
  return (
    <div style={{ padding: 12 }}>
      <h2>Prodotti (React)</h2>
      <ul>
        {items.map(p => (
          <li key={p.id}>
            {p.name} – € {p.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
