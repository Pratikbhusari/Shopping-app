import { BrowserRouter, Route, Routes } from "react-router-dom";
import Nav from "./Components/Nav";
import Home from "./Components/Home";

import { useState } from "react";
import CartItem from "./CartItem";
import { toast } from "react-hot-toast";
import { items } from "./data";
import Contact from "./Components/Contactus";




const App = () => {

  const theme = {
    colors: {
      heading: "rgb(24 24 29)",
      text: "rgba(29 ,29, 29, .8)",
      white: "#fff",
      black: " #212529",
      helper: "#8490ff",

      bg: "#F6F8FA",
      footer_bg: "#0a1435",
      btn: "rgb(98 84 243)",
      border: "rgba(98, 84, 243, 0.5)",
      hr: "#ffffff",
      gradient:
        "linear-gradient(0deg, rgb(132 144 255) 0%, rgb(98 189 252) 100%)",
      shadow:
        "rgba(0, 0, 0, 0.02) 0px 1px 3px 0px,rgba(27, 31, 35, 0.15) 0px 0px 0px 1px;",
      shadowSupport: " rgba(0, 0, 0, 0.16) 0px 1px 4px",
    },
    media: {
      mobile: "768px",
      tab: "998px",
    },
  };


  const[products,setProducts]=useState(items);



  const[cart,setcart]=useState([])
  const[showCart, setShowCart]=useState(false)
  console.log(showCart)

  const addToCart=(data)=>{

    setcart([...cart,data])
    toast.success("Added To Cart")

  }

  const ItemDetail = (data)=>{
    setProducts([...products,data])
  }

  const removeFromCart=()=>{
    setcart([...cart])
  }


  return (
    <div>
      <BrowserRouter>
        <Nav count={cart.length} setShowCart={(value)=> setShowCart(value)} />

        <Routes>
          <Route path="/" element={<Home  products={products}  addToCart={addToCart} setProducts={setProducts} ItemDetail={ItemDetail} /> } > Home</Route>
          <Route path="/cartitem" element={<CartItem cart={cart} count={cart.length} removeFromCart={removeFromCart} setcart={setcart} />}>CartItem</Route>
          <Route path="/ItemDetail" element={<ItemDetail ItemDetail={ItemDetail}/>}>CartItem</Route>
          <Route path="/contactus" element={<Contact theme={theme}/>}>Contact </Route>
          

        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
