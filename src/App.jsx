import './App.css'
import './index.css'
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home'
import Wonders from './pages/Wonders';
import Survey from './pages/Survey';
import Login from './pages/Login';
import Role from './pages/Role';
import BuyerSignup from './pages/BuyerSignup';
import SellerSignup from './pages/SellerSignup';
import SellerDashboard from './pages/SellerDashboard';
import AddProduct from './components/sellerdashboard/dashboardComponents/AddProduct';
import DeleteProduct from './components/sellerdashboard/dashboardComponents/DeleteProduct';
import RefillStock from './components/sellerdashboard/dashboardComponents/RefillStock';
import AdminDashboard from './pages/AdminDashboard';
import BuyerDashboard from './pages/BuyerDashboard';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import SummaryPage from './components/summary/SummaryPage';
import { CartProvider } from './components/cart/CartContext';
import ScrollToTop from './components/ScrollToTop';
import ProtectedRoutes from './components/ProtectedRoutes';
import Summary from './pages/Summary';
function App() {
  return (
    <>
    <CartProvider>
      <ScrollToTop/>
      <Routes>
        <Route path='/' element={ <Home/> }/>
        <Route path='Wonders-of-tea' element={ <Wonders/> }/>
        <Route path='Take-a-survey' element={<ProtectedRoutes element={ <Survey/> }/>} />
        <Route path='Login' element={ <Login/> } />
        <Route path='Role' element={<Role />} />
        <Route path="BuyerSignup" element={ <BuyerSignup />} />
        <Route path="SellerSignup" element={ <SellerSignup />} />
        <Route path="AdminDashboard" element={<AdminDashboard/> }/>
        <Route path="SellerDashboard/*" element={ <SellerDashboard/> }>
          <Route path="addproduct" element={<AddProduct />} />
          <Route path="deleteproduct" element={<DeleteProduct/>}/>
          <Route path="refillstock" element={<RefillStock/>}/>
        </Route>
        <Route path="BuyerDashboard" element={ <BuyerDashboard/> }/>
        <Route path="shop" element={<Shop/>}/>
        <Route path="cart" element={<Cart/>}/>
        <Route path="summary" element={<Summary />} />
      </Routes> 
    </CartProvider>
    </>
  )
}

export default App;