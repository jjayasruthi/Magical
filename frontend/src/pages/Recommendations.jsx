
import { useEffect, useState } from 'react';
import { getProducts } from '../services/productService';
import ProductCard from '../components/ProductCard.jsx';
import './Recommendations.css';

function Recommendations() {
  const [products, setProducts] = useState([]);
  const [budget, setBudget] = useState('');
  const [skinType, setSkinType] = useState('');
  const [concern, setConcern] = useState('');
  const [recommendedProducts, setRecommendedProducts] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getProducts()
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Unable to load products.');
        setLoading(false);
      });
  }, []);

  const handleReset = () => {
    setSkinType('');
    setConcern('');
    setBudget('');
    setRecommendedProducts([]);
    setHasSearched(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setHasSearched(true);

    const results = products.filter((product) => {
      const skinTypes = (product.skinType || '')
        .split(',')
        .map((item) => item.trim());

      const concerns = (product.concern || '')
        .split(',')
        .map((item) => item.trim());

      return (
        product.category === 'Skincare' &&
        skinTypes.includes(skinType) &&
        concerns.includes(concern) &&
        product.price <= Number(budget)
      );
    });

    setRecommendedProducts(results);
  };

  return (
    <div className="recommendations-page">
      <h1>Beauty Recommendations</h1>
      <p>Find products based on your skin type and concern.</p>

      {loading && <p>Loading products...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <form onSubmit={handleSubmit}>
          <label>Choose Your Skin Type</label>

          <select
            value={skinType}
            onChange={(event) => setSkinType(event.target.value)}
            required
          >
            <option value="">Select Skin Type</option>
            <option value="Oily">Oily</option>
            <option value="Dry">Dry</option>
            <option value="Normal">Normal</option>
            <option value="Combination">Combination</option>
          </select>

          <label>Choose Your Skin Concern</label>

          <select
            value={concern}
            onChange={(event) => setConcern(event.target.value)}
            required
          >
            <option value="">Select Skin Concern</option>
            <option value="Acne">Acne</option>
            <option value="Dark Spots">Dark Spots</option>
            <option value="Dryness">Dryness</option>
            <option value="Dullness">Dullness</option>
          </select>

          <label>Choose Your Budget</label>

          <select
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
            required
          >
            <option value="">Select Your Budget</option>
            <option value="300">Under ₹300</option>
            <option value="500">Under ₹500</option>
            <option value="1000">Under ₹1000</option>
          </select>

          <button type="submit" className="find-button">
            Find Products
          </button>

          <button
            type="button"
            className="clear-button"
            onClick={handleReset}
          >
            Clear Filters
          </button>
        </form>
      )}

      {hasSearched && (
        <>
          <h2 className="results-heading">
            Recommended Products
          </h2>

          {recommendedProducts.length > 0 ? (
            <div className="product-grid">
              {recommendedProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          ) : (
            <p className="no-products">
              No matching products found. Try changing your selections.
            </p>
          )}
        </>
      )}
    </div>
  );
}

export default Recommendations;
