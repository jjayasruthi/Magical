
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../services/productService';
import './Makeup.css';

function Makeup() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getProducts()
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Unable to load makeup products.');
        setLoading(false);
      });
  }, []);

  const makeupProducts = products.filter(
    (product) => product.category === 'Makeup'
  );

  return (
    <div className="makeup-page">
      <h1>Makeup Collection</h1>
      <p>Explore our makeup products.</p>

      {loading && <p>Loading products...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <div className="product-grid">
          {makeupProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Makeup;
