import React from "react";

import CardItem from "./CardItem";

function Home({ products, addToCart ,setProducts , ItemDetail }) {

 
  return (
    <div className=" bg-slate-100">
      
      <p>.</p>

      <CardItem products={products} addToCart={addToCart} setProducts={setProducts} CartItem={CardItem} ItemDetail={ItemDetail}></CardItem>
    </div>
  );
}

export default Home;
