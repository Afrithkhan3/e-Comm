
import { Routes, Route } from 'react-router-dom'

import CustomerLayout from '../layouts/CustomerLayout'
import HomePage from '../pages/customer/HomePage'
import ProductsPage from '../pages/customer/ProductsPage'
import CartPage from '../pages/customer/CartPage'
import LoginPage from '../pages/auth/LoginPage'
import NotFoundPage from '../pages/NotFoundPage'

function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<CustomerLayout />}>

        <Route index element={<HomePage />} />

        <Route path="products" element={<ProductsPage />} />

        <Route path="cart" element={<CartPage />} />

        <Route path="login" element={<LoginPage />} />

        <Route path="*" element={<NotFoundPage />} />

      </Route>

    </Routes>
  )
}

export default AppRoutes
