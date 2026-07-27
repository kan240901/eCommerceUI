import React from 'react'
import Navigation from '../customer/components/Navigation'
import HomePage from '../customer/Pages/HomePage/HomePage'
import CartPage from '../customer/components/CartPage'
import ProductDetails from '../customer/components/ProductDetail/ProductDetails'
import ProductPage from '../customer/components/ProductDetail/ProductPage'
import {Route,Routes} from 'react-router-dom'
import Footer from '../customer/components/Footer'
import CheckOut from '../customer/components/CheckOut.js/CheckOut'
import OrderHistory from '../customer/components/OrderHistory'
import OrderDetail from '../customer/components/OrderDetail'

const CustomerRoutes = () => {
  return (
    <div>
      <div>
        <Navigation/>
      </div>
      <Routes>
        <Route path="/" element={<HomePage/>}></Route>
        <Route path="/cart" element={<CartPage/>}></Route>
        <Route path="/:lavelOne/:lavelTwo/:lavelThree" element={<ProductPage/>}></Route>
        <Route path="/product/:productId" element={<ProductDetails/>}></Route>
        <Route path="/checkout" element={<CheckOut/>}></Route>
        <Route path="/account/order" element={<OrderHistory/>}></Route>
        <Route path="account/order/:orderId" element={<OrderDetail/>}></Route>
      </Routes>
      <div>
        <Footer/>
      </div>
    </div>
  )
}

export default CustomerRoutes
