import React from "react";
import { useNavigate } from "react-router-dom";

const TAX_RATE = 0.09;

const Cart = ({ cart, setCart }) => {
  const navigate = useNavigate();
  const updateQuantity = (id, value) => {
    setCart((prev) =>
      prev.map((item) => item.id === id ? { ...item, quantity: Number(value) } : item)
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce((sum, item) => {
    const price = item.salePrice || item.originalPrice;
    return sum + price * item.quantity;
  }, 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  return (
    <div id="books__body">
      <main id="books__main">
        <div className="books__container">
          <div className="row">
            <div className="cart__title">
              <h2>Cart</h2>
            </div>
            <div className="cart">
              <div className="cart__header">
                <span className="cart__book">Book</span>
                <span className="cart__quantity">Quantity</span>
                <span className="cart__total">Total</span>
              </div>
              <div className="cart__body">
                {cart.length === 0 ? (
                  <p style={{ padding: "24px" }}>Your cart is empty.</p>
                ) : (
                  cart.map((item) => {
                    const price = item.salePrice || item.originalPrice;
                    return (
                      <div className="cart__item" key={item.id}>
                        <div className="cart__book">
                          <img src={item.url} alt={item.title} className="cart__book--img" />
                          <div className="cart__book--info">
                            <span className="cart__book--title">{item.title}</span>
                            <span className="cart__book--price">${price.toFixed(2)}</span>
                            <button
                              className="cart__book--remove"
                              onClick={() => removeItem(item.id)}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                        <div className="cart__quantity">
                          <input
                            type="number"
                            min={1}
                            max={99}
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.id, e.target.value)}
                            className="cart__input"
                          />
                        </div>
                        <div className="cart__total">${(price * item.quantity).toFixed(2)}</div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
            <div className="total">
              <div className="total__item">
                <span>Subtotal</span>
                <span className="total__price">${subtotal.toFixed(2)}</span>
              </div>
              <div className="total__item">
                <span>Tax</span>
                <span className="total__price">${tax.toFixed(2)}</span>
              </div>
              <div className="total__item total__sub-total">
                <span>Total</span>
                <span className="total__price">${total.toFixed(2)}</span>
              </div>
              <button
                className="btn btn__checkout"
                disabled={cart.length === 0}
                onClick={() => navigate("/checkout")}
              >
                Proceed to checkout
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Cart;
