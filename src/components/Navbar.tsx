import {  AlignJustify, Handbag, Heart, Package, Search, Settings, ShoppingCart, UserRound } from "lucide-react"
import { Link } from "react-router"



const Navbar = () => {
  return (
    <div className="flex text-justify gap-2 items-center p-3 border-b border-gray-300 h-[50px] bg-blue-700 ">
     <div className="flex items-center justify-around  w-[200px] text-white "> <AlignJustify/>
     <div className="w-[30px] h=[40px] bg-red-400 rounded ml-1"><ShoppingCart className="text-white" /></div>
        <div className="h-[50px]  flex justify-center items-center ">
            <h1 className="text-white text-2xl font-serif">BuyBazaar</h1>
        </div>
        </div>
        <div className='ml-4  flex '>
        <input placeholder='Search items' className="w-[400px] h-[30px] bg-white rounded relative " />
        <Search  className='mt-1.5 ml-1 hover:bg-amber-300 absolute  ml-90 -mt-3'/>
      </div>
      <div className="flex items-center gap-8 ml-5 text-white">
        <NavLink  link="/"  lable="Home"/>
        <NavLink  link="/product"  lable="Product"/>
        <NavLink link="/order" lable="Order"/>
        <div className="flex gap-0.5 items-center justify-center ">
        <NavLink link="/cart" lable="Cart"/>
        <Handbag className="text-black"/>
        </div>
        <NavLink link="/login" lable="Log in"/>
        <NavLink link="/signup" lable="Sign up"/>
        <div className="w-[30px] h-[30px] border border-black rounded-2xl flex items-center justify-center bg-black">
          <UserRound/>
        </div>
        </div>
        </div>
    
  )
}

const NavLink=({link,lable})=>{
  
  return(
  <Link to={link}> 
    {lable}
  </Link>
)
}

export default Navbar