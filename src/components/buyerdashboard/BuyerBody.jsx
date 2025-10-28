import {React, useEffect, useState} from 'react'
import classes from './BuyerBody.module.css'
import axios from 'axios'
const AdminBody = () => {
  const [products, setProducts] = useState([]);
  
  useEffect(() => { 
    axios.get('http://localhost:3000/getPreviousOrders', { withCredentials: true })
    .then(response => {
      console.log("Fetched orders:", response.data.orders);
        setProducts(response.data.orders); // Assuming products are in the `products` field
    })
    .catch(error => {
        console.log("Error fetching products:", error);
    });
  }, []);
  return (  
    <div className={classes.buyerBodyContainer}>
        <h1>Previous Orders</h1>
        <div className={classes.productsContainer}>

        
          <div className={classes.productGrid}>
          {products.map((order, index) => (
            
            <div key={index} className={classes.productCard}>
              <h4>Items:</h4>
              <ul>
                {order.products.map((item, idx) => (
                  <li key={idx}>
                    {item.productName} × {item.quantity} = ₹{item.productPrice * item.quantity}
                  </li>
                ))}
              </ul>
              <hr className={classes.headerRuler}/>
              <p><strong>Status:</strong> {order.status}</p>
              <p><strong>Total:</strong> ₹{order.totalAmount}</p>
              <p><strong>Order Date:</strong> {new Date(order.orderDate).toLocaleString()}</p>
            </div>
          ))}

          </div>
        </div>
    </div>
  )
}

export default AdminBody
