
import { useContext } from 'react';
import { CartContext } from '../context/CartContext.jsx';
import './ProductCard.css';

function ProductCard({ name, price, image, rating, id }) {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart({ id, name, price, image, rating });
    alert('Product added to cart!');
  };

  return (
    <div className="product-card">
      <img src={image} alt={name} />

      <div className="product-info">
        <h3>{name}</h3>
        <p className="rating">⭐ {rating}</p>
        <p className="price">₹{price}</p>

        <button onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
