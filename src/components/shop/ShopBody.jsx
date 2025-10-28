import { React, useEffect, useState } from 'react';
import axios from 'axios';
import classes from './ShopBody.module.css'
import { useCart } from '../cart/CartContext';
function ShopBody() {
    const[isAuthenticated, setIsAuthenticated] = useState('')
    const [products, setProducts] = useState([]);
    const { addToCart, isInCart } = useCart();
    useEffect(() => {
        axios.get('http://localhost:3000/user', { withCredentials: true })
            .then(response => {
                if (response.data.isAuthenticated) {
                    setIsAuthenticated(true);
                } else {
                    setIsAuthenticated(false);
                }
            })
            .catch(err => {
                console.log("Error checking authentication:", err);
                setIsAuthenticated(false);
            });
        // Fetching products from the backend
        axios.get('http://localhost:3000/getProducts')  // Adjust the URL as necessary
            .then(response => {
                setProducts(response.data.products); // Assuming products are in the `products` field
            })
            .catch(error => {
                console.log("Error fetching products:", error);
            });
    }, []);

    const handleAddToCart = async (productId) => {
        try {
            const response = await axios.post('http://localhost:3000/addToCart', { productId }, { withCredentials: true });
            if (response.status === 200) {
                console.log('Product added to cart!');
                // Optionally, you can refresh the cart count or fetch updated cart data
                window.location.reload();
            }
            
        } catch (error) {
            console.error("Error adding to cart:", error);
            alert("Error adding to cart. Please try again.");
        }
    };
    

  return (
    <div className={classes.shopContainer}>
            <h1>Welcome to the Tea Shop!</h1>
            <div className={classes.productGrid}>
                {products.length > 0 ? (
                    products.map(product => (
                        <div key={product._id} className={classes.productCard}>
                            {/* {console.log(product.productPhoto)} */}
                            <img src={product.productPhoto} alt={product.productName} />
                            <h2>{product.productName}</h2>
                            <p>Price: ₹{product.productPrice}</p>
                            <p>Stock: {product.productCount}</p>
                            {/* Render the Add to Cart button only if the user is authenticated */}
                            {isAuthenticated ? (
                                isInCart(product._id) ? (
                                    <p className={classes.inCart}>Already in Cart</p>
                                ) : (
                                    <button className={classes.addToCart}
                                        onClick={() => handleAddToCart(product._id)}
                                        disabled={product.productCount === 0}>
                                        Add to Cart
                                    </button>
                                )
                            ) : (
                                <p>Please log in to add products to your cart.</p>
                            )}
                        </div>
                    ))
                ) : (
                    <p>No products available</p>
                )}
            </div>
        </div>
  )
}

export default ShopBody
