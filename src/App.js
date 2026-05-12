import './App.css';
import Nav from './Components/Nav';
import Footer from './Components/Footer';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import BookInfo from './pages/BookInfo';
import Home from './pages/Home';
import BooksPage from './pages/Books';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import { books } from './data';
import React, { useState } from 'react';


function App() {
  const [cart, setCart] = React.useState([]);

  function addToCart(book) {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === book.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...book, quantity: 1 }];
      }
    });
  }

  return (
    <Router>
      <div className="App">
        <Nav cart={cart} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<BooksPage />} />
          <Route path='/books/:id' element={<BookInfo books={books} addToCart={addToCart} />} />
          <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
          <Route path="/checkout" element={<Checkout cart={cart} setCart={setCart} />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
