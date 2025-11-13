// app/components/Store.jsx
'use client';

import { useEffect, useState } from 'react';

export default function Store() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch('https://fakestoreapi.com/products');
        if (!res.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await res.json();
        setProducts(data); // should be 20 products
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Fake Store</h1>
      <p>Type in the search bar to filter products by title.</p>

      <input
        type="text"
        placeholder="Search by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: '8px',
          marginBottom: '10px',
          width: '100%',
          maxWidth: '400px',
        }}
      />

      {loading && <p>Loading products...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading && !error && (
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            marginTop: '10px',
          }}
        >
          <thead>
            <tr>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>Title</th>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>Image</th>
              <th style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>Price</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id}>
                <td
                  style={{
                    padding: '8px',
                    borderBottom: '1px solid #eee',
                    verticalAlign: 'top',
                  }}
                >
                  {product.title}
                </td>
                <td
                  style={{
                    padding: '8px',
                    borderBottom: '1px solid #eee',
                    verticalAlign: 'top',
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    style={{ maxWidth: '80px', maxHeight: '80px', objectFit: 'contain' }}
                  />
                </td>
                <td
                  style={{
                    padding: '8px',
                    borderBottom: '1px solid #eee',
                    verticalAlign: 'top',
                  }}
                >
                  ${product.price.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}