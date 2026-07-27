import Navigation from './customer/components/Navigation';
import ProductPage from './customer/components/ProductDetail/ProductPage';
import HomePage from './customer/Pages/HomePage/HomePage';
import ProductDetails from './customer/components/ProductDetail/ProductDetails.js';
import CartPage from './customer/components/CartPage.js';
import CheckOut from './customer/components/CheckOut.js/CheckOut.js';
import OrderHistory from './customer/components/OrderHistory.js';
import OrderDetail from './customer/components/OrderDetail.js';
import CoustomerRoutes from './Routes/CustomerRoutes.js';
import {Route,Routes} from 'react-router-dom'

function App() {
  return (
    <div>
      <Routes>
        <Route path='/*' element ={<CoustomerRoutes/>}></Route>
      </Routes>
      {/* <Navigation /> */}
      {/* <ProductPage/> */}
      {/* <HomePage/> */}
      {/* <ProductDetails/> */}
      {/* <CartPage/> */}
      {/* <CheckOut/> */}
      {/* <OrderHistory/> */}
      {/* <OrderDetail/> */}
    </div>
  );
}

export default App;
