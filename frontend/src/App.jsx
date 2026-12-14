
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Background3D from './components/Background3D';
import Home from './pages/Home';
import Makeup from './pages/Makeup';
import Skincare from './pages/Skincare';
import Recommendations from './pages/Recommendations';
import Cart from './pages/Cart';

import './App.css';

function App() {
  return (
    <>
      <Navbar />
      <Background3D />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/makeup" element={<Makeup />} />
        <Route path="/skincare" element={<Skincare />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
}

export default App;
