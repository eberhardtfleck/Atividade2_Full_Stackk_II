import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Home from "./pages/Home";
import ProductsList from "./components/ProductsList";
import ProductDetails from "./components/ProductDetails";
import UsersList from "./components/UsersList";
import EditProduct from "./pages/EditProduct";
import EditUser from "./pages/EditUser";
import AddProduct from "./pages/AddProduct";
import AddUser from "./pages/AddUser";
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
            <Route path="/products/edit/:id" element={<EditProduct />} />
            <Route path="/users/edit/:id" element={<EditUser />} />
            <Route path="/products/add" element={<AddProduct />} />
            <Route path="/users/add" element={<AddUser />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
