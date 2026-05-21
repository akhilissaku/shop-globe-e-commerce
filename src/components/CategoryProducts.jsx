import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import ProductItem from './ProductItem';

function CategoryProducts() {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    setError(null); 
    fetch(`https://dummyjson.com/products/category/${category}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch category products');
        return res.json();
      })
      .then(data => setProducts(data.products))
      .catch(err => setError(err.message));
  }, [category]);

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: '1rem' }}>
      <h2 style={{ textAlign: 'center' }}>Category: {category}</h2>

     
      <div style={{ display: 'flex', justifyContent: 'center', margin: '1rem 0' }}>
        <input
          type="text"
          placeholder="Search in category..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            padding: '0.5rem',
            width: '60%',
            borderRadius: '4px',
            border: '1px solid #ccc'
          }}
        />
      </div>

      {error && (
        <p style={{ textAlign: 'center', color: 'red' }}>Error: {error}</p>
      )}

      {/* Products Grid */}
      <div className="product-list">
        {filtered.map(product => (
          <ProductItem key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default CategoryProducts;
