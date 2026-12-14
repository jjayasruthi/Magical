
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-page">

      <section className="beauty-hero">

        <div className="hero-panel hero-products">
          <div className="hero-label">
            BEAUTY COLLECTION
          </div>
        </div>

        <div className="hero-panel hero-center">
          <div className="hero-text">
            <p className="hero-subtitle">
              DISCOVER YOUR MAGIC
            </p>

            <h1>
              YOUR BEAUTY.
              <br />
              YOUR MAGIC.
            </h1>

            <p className="hero-quote">
              Celebrate your uniqueness.
              <br />
              Let your natural beauty shine.
            </p>

            <Link to="/makeup" className="hero-button">
              EXPLORE BEAUTY
            </Link>
          </div>
        </div>

        <div className="hero-panel hero-model">
          <div className="hero-label">
            GLOW WITH CONFIDENCE
          </div>
        </div>

      </section>

    </div>
  );
}

export default Home;
