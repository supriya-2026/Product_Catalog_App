

import React from 'react';
import { useState,useEffect } from 'react';
import { useParams } from 'react-router-dom';

function ProductDetails(){
  const {id}=useParams;
  const[product,setProduct]=useState(null);
  useEffect(()=>{
    fetch('https://fakestoreapi.com/products/${id}')
            .then(res=>res.json())   
            .then((data)=>setProduct(data))         
            .then(json=>console.log(json))
  },[id])

  if(!product){
    return <h2>Loading...</h2>
  }
  return (
    <div>
      <img src={product.image} alt={product.title}/>
      <div>
        <h1>{product.title}</h1>
        <h2>${product.price} </h2>
        <p>{product.description}</p>

        <h3>{product.category}</h3>
      </div>
    </div>
  );
}

export default ProductDetails;
