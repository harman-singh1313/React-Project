import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import ProductItem from './ProductItem'

const RelatedProducts = ({category,Sub_Category}) => {
    const[related, setRelated]= useState([])
    const {products}= useContext(ShopContext);

useEffect(()=>{
    if(products.length>0){
        let productsCopy = products.slice();
        productsCopy= productsCopy.filter((item)=> category=== item.category);
        productsCopy= productsCopy.filter((item)=>Sub_Category===item.Sub_Category);

        setRelated(productsCopy.slice(0,6));
    }
},[products])

  return (
   <div className="container">

    <div className="row d-flex flex-wrap ">
                {
                    related.map((item,index)=>(
                        <div className="col-lg-2 col-md-4 col-sm-5 col-6 mt-4">
                        <ProductItem key={index} id={item._id} name={item.name} price={item.price} image={item.image}/>
        </div>
                    ))
                }
    </div>
   </div>
  )
}

export default RelatedProducts