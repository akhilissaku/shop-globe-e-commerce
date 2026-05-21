import ProductItem from './ProductItem';
import useFetch from '../hooks/useFetch';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function ProductList() {
  const { data: allData = [] } = useFetch('https://dummyjson.com/products?limit=100');
  const [search, setSearch] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch('https://dummyjson.com/products/categories')
      .then(res => res.json())
      .then(data => {
        setCategories(data);
      });
  }, []);

  const handleSearch = () => {
    setSearch(searchQuery.trim());
  };

  const filtered = allData.filter(p => {
    const searchText = search.toLowerCase();
    const title = p.title?.toLowerCase() || '';
    const brand = p.brand?.toLowerCase() || '';
    const category = p.category?.toLowerCase() || '';

    return (
      title.includes(searchText) ||
      brand.includes(searchText) ||
      category.includes(searchText)
    );
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1rem' }}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') handleSearch();
          }}
          style={{ padding: '0.5rem', width: '60%' }}
        />
        <button
          onClick={handleSearch}
          style={{
            backgroundColor: '#e94e1b',
            color: '#fff',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Search
        </button>
      </div>

      <div className="category-list">
        {categories.map((cat, i) => (
          <Link
            to={`/category/${cat.slug || cat}`}
            key={cat.slug || cat}
            className="category-chip"
          >
            {(cat.name || cat).replace(/-/g, ' ')}
          </Link>
        ))}
      </div>

      <h2
        style={{
          textAlign: 'center',
          marginTop: '2rem',
          fontSize: '1.8rem',
          color: '#333',
          fontWeight: '600',
        }}
      >
        Recommended Items
      </h2>
      <div className="product-list">
        {filtered.map(product => (
          <ProductItem key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
