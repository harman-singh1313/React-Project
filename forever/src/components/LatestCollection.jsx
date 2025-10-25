import React, { useContext, useEffect, useState } from 'react'
import Hero from './Hero'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import Collection from '../pages/Collection'
import ProductItem from './ProductItem'

const LatestCollection = () => {
  const { products } = useContext(ShopContext)
  const [latestProducts, SetLatestProducts] = useState([]);

  useEffect(() => {
    SetLatestProducts(products.slice(0, 12))
  },[]);

  console.log(products)
  return (
    <div className="container p-0">
      <div className=' pt-5 d-flex flex-column text-center justify-content-center'>
        <div className='m-auto '>
          <Title text1={'LATEST'} text2={'COLLECTION'} />

        </div>
        <div >
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit.
          </p>

        </div>
      </div>
      {/* Rendering products */}


      <div className="row  d-flex flex-wrap m-0 mt-5">
        {latestProducts.map((item, index) => (
          <div key={index} className="col-6  col-md-5 col-lg-2">

            <ProductItem
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
            />
          </div>
        ))}
      </div>
    </div>




  )
}

export default LatestCollection