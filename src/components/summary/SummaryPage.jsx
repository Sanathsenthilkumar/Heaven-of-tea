import { useLocation } from 'react-router-dom';
import axios from 'axios';
import classes from './SummaryPage.module.css';

function SummaryPage() {
    const location = useLocation();
    const { cartItems = [], totalPrice = 0 } = location.state || {}; // Add fallback values
  
    const handleConfirmCheckout = async () => {
      try {
        const response = await axios.post('http://localhost:3000/checkout', { cartItems }, { withCredentials: true });
        //console.log("Cart Items:", JSON.stringify(cartItems));
        if (response.status === 200) {
          alert('Checkout successful!');
          window.location.href = '/shop'; // Redirect to shop page
        }
      } catch (error) {
        console.error('Error during checkout:', error);
        alert('Checkout failed. Please try again.');
      }
    };

    return (
        <div className={classes.summaryPage}>
            <h2 className={classes.heading}>Order Summary</h2>

            <div className={classes.itemsList}>
                {cartItems.map((item, index) => (
                    <div className={classes.item} key={index}>
                        <div className={classes.itemInfo}>
                            <p className={classes.itemName}>{item.productName}</p>
                            <p className={classes.itemQuantity}>Quantity: {item.quantity}</p>
                        </div>
                        <p className={classes.itemPrice}>₹{item.productPrice}</p>
                    </div>
                ))}
            </div>

            <div className={classes.totalPrice}>
                <h3>Total: ₹{totalPrice.toFixed(2)}</h3>
            </div>

            <div className={classes.actions}>
                <button className={classes.bookOrderBtn} onClick={handleConfirmCheckout}>
                    Book Order
                </button>
            </div>
        </div>
    );
    };

export default SummaryPage;