

import React from 'react';
import { useState,useEffect } from 'react';
import { Link } from 'react-router-dom';

function Home(){
  const[products,setProducts]=useState([]);
  useEffect(()=>{
    fetch(`https://fakestoreapi.com/products`)
            .then(res=>res.json()) 
            .then((data)=>setProducts(data))           
            .then(json=>console.log(json))
  },[]);
  return (
    <div>
      <h1>Products</h1>
      <div>
        {products.map((product)=>(
          <div key={product.id}>
            <img src={product.image} alt={product.title}/>
            <h3>{product.title}</h3>
            <h2>${product.price}</h2>

            <Link to={`/product/${product.id}`}>
            <button>view details</button>
            </Link>
            </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
