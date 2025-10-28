import React from 'react';
import classes from './CartBody.module.css';
import { useCart } from './CartContext';
import { useNavigate } from 'react-router-dom';

function CartBody() {

  const nav = useNavigate();
  const { cartItems, removeFromCart, updateCartItem, getTotalPrice } = useCart();

  const decreaseQuantity = (productId) => {
    const item = cartItems.find(i => i._id === productId);
    if (!item) return;
    const newQty = Math.max(item.quantity - 1, 1);
    updateCartItem(productId, newQty);
  };

  const increaseQuantity = (productId) => {
    const item = cartItems.find(i => i._id === productId);
    if (!item) return;
    updateCartItem(productId, item.quantity + 1);
  };

  function handleCheckout() {
    nav('/summary', { state: { cartItems, totalPrice: getTotalPrice() } });
  }
  return (
    <div className={classes.cartContainer}>
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty. Shop now!</p>
      ) : (
        <div className={classes.cartItems}>
          {cartItems.map((item, index) => (
            <div key={index} className={classes.cartItem}>
              {item.productName ? ( // Check if product details exist
                <>
                  <img src={`http://localhost:3000/${item.productPhoto}`} alt={item.productName} />
                  <div className={classes.itemDetails}>
                    <div>
                      <h3>{item.productName}</h3>
                      <p>Price: ₹{item.productPrice}</p>
                    </div>
                    <div className={classes.controlsRow}>
                      <div className={classes.quantityControls}>
                        <button onClick={() => decreaseQuantity(item._id)}>-</button>
                        <span>{item.quantity || 1}</span>
                        <button onClick={() => increaseQuantity(item._id)}>+</button>
                      </div>
                      <button onClick={() => removeFromCart(item._id)} className={classes.removeBTN}>Remove</button>
                    </div>
                  </div>
                </>
              ) : (
                <p>Product details not available</p>
              )}
            </div>
          ))}
          <p className={classes.total}>Total: ₹{getTotalPrice().toFixed(2)}</p>
          <button className={classes.checkoutButton} onClick={handleCheckout}>
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}

export default CartBody;