import { useEffect, useState } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"

import Home from "./pages/Home"
import Products from "./pages/Products"
import ProductDetails from "./pages/ProductDetails"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Cart from "./pages/Cart"
import Checkout from "./pages/Checkout"
import Orders from "./pages/Orders"
import AdminDashboard from "./pages/AdminDashboard"
import AddProduct from "./pages/AddProduct"
import EditProduct from "./pages/EditProduct"
import Payment from "./pages/Payment"

function App() {
  const [cart, setCart] = useState(

  JSON.parse(localStorage.getItem("cart")) || []

)
useEffect(() => {

  localStorage.setItem(

    "cart",

    JSON.stringify(cart)

  )

}, [cart])
  const [user, setUser] = useState(

  JSON.parse(localStorage.getItem("user")) || null

)
useEffect(() => {

  localStorage.setItem(

    "user",

    JSON.stringify(user)

  )

}, [user])
  return (
    <BrowserRouter>

      <Navbar
  cart={cart}
  user={user}
  setUser={setUser}
/>

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Products />} />
        

       <Route
  path="/product/:id"
  element={
    <ProductDetails
      cart={cart}
      setCart={setCart}
    />
  }
/>

        <Route

  path="/login"

  element={
    <Login
      setUser={setUser}
    />
  }

/>

        <Route path="/register" element={<Register />} />

        <Route
  path="/cart"
  element={
    <Cart
      cart={cart}
      setCart={setCart}
    />
  }
/>

       <Route

  path="/checkout"

  element={
    <Checkout
      cart={cart}
      user={user}
      setCart={setCart}
    />
  }

/>

       <Route
  path="/orders"
  element={<Orders />}
/>

<Route
  path="/admin-dashboard"
  element={<AdminDashboard />}
/>
        <Route path="/add-product" element={<AddProduct />} />
        <Route
  path="/edit-product/:id"
  element={<EditProduct />}
/>
<Route

  path="/payment"

  element={
    <Payment
      cart={cart}
      user={user}
      setCart={setCart}
    />
  }

/>
      </Routes>

    </BrowserRouter>
  )
}

export default App