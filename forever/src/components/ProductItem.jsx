import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import{Link} from 'react-router-dom'
const ProductItem = ({id,image,name,price}) => {

    const {currency}= useContext(ShopContext);

  return (
 
    // This link is use Because on click open a product page

    <Link  to={`/product/${id}`} className="text-decoration-none text-dark">
      <div className=' overflow-hidden '>

        <img className=' img-fluid ' src={image[0]} alt={name} />


      </div>

      <p className='pt-3 '>
        {name}
      </p>
      <p className='fw-bold  ' >
        {currency}{price}
      </p>
    </Link>
  )
}

export default ProductItem