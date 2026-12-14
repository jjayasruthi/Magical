
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../services/productService';
import './Skincare.css';

function Skincare() {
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
        setError('Unable to load skincare products.');
        setLoading(false);
      });
  }, []);

  const skincareProducts = products.filter(
    (product) => product.category === 'Skincare'
  );

  return (
    <div className="skincare-page">
      <h1>Skincare Collection</h1>
      <p>Discover skincare products for your skin.</p>

      {loading && <p>Loading products...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <div className="product-grid">
          {skincareProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Skincare;
