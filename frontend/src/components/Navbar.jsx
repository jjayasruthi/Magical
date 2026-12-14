
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import './Navbar.css';

function Navbar() {
  const { cart } = useContext(CartContext);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">
      <div className="logo">
        Magical
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/makeup">Makeup</Link>
        <Link to="/skincare">Skincare</Link>
        <Link to="/recommendations">Recommendations</Link>
      </div>

      <div className="cart">
        <Link to="/cart">
          Cart 🛒 ({cartCount})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
