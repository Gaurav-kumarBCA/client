import { BrowserRouter, Route, Routes } from "react-router"
import Home from "./pages/Home"
import Product from "./pages/Product"
import Categories from "./pages/Categories"
import Order from "./pages/Order"
import Users from "./pages/Users"
import Login from "./pages/Login"
import Cart from "./pages/Cart"
import SignUp from "./pages/SignUp"

const App = () => {
  return <BrowserRouter>
  <Routes>
<Route path="/" element={<Home/>}/>
<Route path="/product" element={<Product/>}/>
<Route path="/category" element={<Categories/>}/>
<Route path="/order" element={<Order/>}/>
<Route path="/users" element={<Users/>}/>
<Route path="/login" element={<Login/>}/>
<Route path="/signup" element={<SignUp/>}/>
<Route path="/cart" element={<Cart/>}/>
  </Routes>
  </BrowserRouter>
}

export default App