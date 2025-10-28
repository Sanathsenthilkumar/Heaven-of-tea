import React, { useState,useEffect }  from 'react'
import classes from './DashboardSummary.module.css'
import styles from '../../global.module.css'
import axios from 'axios'
const DashboardSummary = () => {
  const [overview, setOverview] = useState({
        totalProducts: 0,
        recentOrder: null,
        revenue: 0,
        lowStockProducts: []
    });
    useEffect(() => {
        const fetchOverview = async () => {
            try {
                const response = await axios.get('http://localhost:3000/sellerDashboardOverview', { withCredentials: true });
                setOverview(response.data);
            } catch (error) {
                console.error("Error fetching seller dashboard overview:", error);
            }
        };
  
        fetchOverview();
    }, []);

  return (
    <div className={`${classes.summaryContainer} ${styles.borderRadius}`}>
        <h2>Here's your overview</h2>
        <hr className={classes.headerRuler}/>
        <div className={classes.summaryContent}>
            <p>Total products: {overview.totalProducts}</p>
            <p>Recent Order received: {overview.recentOrder ? overview.recentOrder.products.map(product => product.productName).join(', ') : 'No orders yet'}</p>
            <p>Revenue Summary: ₹{overview.revenue.toFixed(2)}</p>
            <p>Product with low stock: {overview.lowStockProducts.length > 0 ? overview.lowStockProducts.map(product => product.productName).join(', ') : 'All stocks are sufficient'}</p>
        </div>
    </div>
  )
}

export default DashboardSummary
