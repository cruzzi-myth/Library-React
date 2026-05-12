import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const TAX_RATE = 0.09;

const EMPTY_FORM = {
  firstName: "", lastName: "", email: "", address: "",
  city: "", state: "", zip: "",
  cardName: "", cardNumber: "", expiry: "", cvv: "",
};

const Checkout = ({ cart, setCart }) => {
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [confirmed, setConfirmed] = useState(false);

  const subtotal = cart.reduce((sum, item) => {
    const price = item.salePrice || item.originalPrice;
    return sum + price * item.quantity;
  }, 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const validate = () => {
    const required = Object.keys(EMPTY_FORM);
    const newErrors = {};
    required.forEach((key) => {
      if (!form[key].trim()) newErrors[key] = "Required";
    });
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setCart([]);
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div id="books__body">
        <main id="books__main">
          <div className="books__container">
            <div className="row checkout__confirmed">
              <div className="checkout__confirmed--icon">✓</div>
              <h2>Order Confirmed!</h2>
              <p>Thanks, {form.firstName}! Your order has been placed and will be on its way soon.</p>
              <Link to="/books">
                <button className="btn" style={{ marginTop: "24px" }}>Continue Shopping</button>
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div id="books__body">
      <main id="books__main">
        <div className="books__container">
          <div className="row">
            <div className="checkout">
              <form className="checkout__form" onSubmit={handleSubmit} noValidate>
                <h2 className="checkout__section-title">Shipping</h2>
                <div className="checkout__row">
                  <div className="checkout__field">
                    <label>First Name</label>
                    <input name="firstName" value={form.firstName} onChange={handleChange} />
                    {errors.firstName && <span className="checkout__error">{errors.firstName}</span>}
                  </div>
                  <div className="checkout__field">
                    <label>Last Name</label>
                    <input name="lastName" value={form.lastName} onChange={handleChange} />
                    {errors.lastName && <span className="checkout__error">{errors.lastName}</span>}
                  </div>
                </div>
                <div className="checkout__field">
                  <label>Email</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} />
                  {errors.email && <span className="checkout__error">{errors.email}</span>}
                </div>
                <div className="checkout__field">
                  <label>Address</label>
                  <input name="address" value={form.address} onChange={handleChange} />
                  {errors.address && <span className="checkout__error">{errors.address}</span>}
                </div>
                <div className="checkout__row">
                  <div className="checkout__field">
                    <label>City</label>
                    <input name="city" value={form.city} onChange={handleChange} />
                    {errors.city && <span className="checkout__error">{errors.city}</span>}
                  </div>
                  <div className="checkout__field checkout__field--sm">
                    <label>State</label>
                    <input name="state" value={form.state} onChange={handleChange} />
                    {errors.state && <span className="checkout__error">{errors.state}</span>}
                  </div>
                  <div className="checkout__field checkout__field--sm">
                    <label>ZIP</label>
                    <input name="zip" value={form.zip} onChange={handleChange} />
                    {errors.zip && <span className="checkout__error">{errors.zip}</span>}
                  </div>
                </div>

                <h2 className="checkout__section-title" style={{ marginTop: "32px" }}>Payment</h2>
                <div className="checkout__field">
                  <label>Name on Card</label>
                  <input name="cardName" value={form.cardName} onChange={handleChange} />
                  {errors.cardName && <span className="checkout__error">{errors.cardName}</span>}
                </div>
                <div className="checkout__field">
                  <label>Card Number</label>
                  <input name="cardNumber" maxLength={19} value={form.cardNumber} onChange={handleChange} placeholder="1234 5678 9012 3456" />
                  {errors.cardNumber && <span className="checkout__error">{errors.cardNumber}</span>}
                </div>
                <div className="checkout__row">
                  <div className="checkout__field">
                    <label>Expiry</label>
                    <input name="expiry" maxLength={5} value={form.expiry} onChange={handleChange} placeholder="MM/YY" />
                    {errors.expiry && <span className="checkout__error">{errors.expiry}</span>}
                  </div>
                  <div className="checkout__field checkout__field--sm">
                    <label>CVV</label>
                    <input name="cvv" maxLength={4} value={form.cvv} onChange={handleChange} placeholder="123" />
                    {errors.cvv && <span className="checkout__error">{errors.cvv}</span>}
                  </div>
                </div>

                <button type="submit" className="btn checkout__submit">Place Order</button>
              </form>

              <div className="checkout__summary">
                <h2 className="checkout__section-title">Order Summary</h2>
                {cart.map((item) => {
                  const price = item.salePrice || item.originalPrice;
                  return (
                    <div className="checkout__summary-item" key={item.id}>
                      <img src={item.url} alt={item.title} className="checkout__summary-img" />
                      <div className="checkout__summary-info">
                        <span className="checkout__summary-title">{item.title}</span>
                        <span>Qty: {item.quantity}</span>
                      </div>
                      <span>${(price * item.quantity).toFixed(2)}</span>
                    </div>
                  );
                })}
                <div className="checkout__totals">
                  <div className="checkout__totals-row">
                    <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="checkout__totals-row">
                    <span>Tax</span><span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="checkout__totals-row checkout__totals-row--total">
                    <span>Total</span><span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Checkout;
