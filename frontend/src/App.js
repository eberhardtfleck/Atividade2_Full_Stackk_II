import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Home from "./pages/Home";
import ProductsList from "./components/ProductsList";
import ProductDetails from "./components/ProductDetails";
import UsersList from "./components/UsersList";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        <nav className="sidebar">
          <h2>Menu</h2>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/products">Produtos</Link>
            </li>
            <li>
              <Link to="/users">Usuários</Link>
            </li>
          </ul>
        </nav>
        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProductsList />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/users" element={<UsersList />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
