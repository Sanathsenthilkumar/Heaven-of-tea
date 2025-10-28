import React from 'react'
import classes from './Seller_body.module.css'
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom'
import DashboardSummary from './DashboardSummary';

const Seller_body = () => {
  

  const Navigate = useNavigate();
  const location = useLocation();
  const hideSummary = location.pathname.includes("addproduct") || location.pathname.includes("deleteproduct") || location.pathname.includes("refillstock")

  return (
    <>
    <div className={classes.sellerBodySection}>
        <div className={classes.sidebarContainer}>
            <div className={classes.sidebarNavItems}>
                <Link to="addproduct"><p>Add a product</p></Link>
                <Link to="deleteproduct"><p>Delete a product</p></Link>
                <Link to="refillstock"><p>Refill Stock</p></Link>
            </div>
        </div>

        <div className={classes.contentArea}>
          { !hideSummary && <DashboardSummary/>}
          <Outlet />
        </div>

    </div>
    </>
  )
}

export default Seller_body