import { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';


const Product = () => {

  const { productId } = useParams(); // using this hook we will get product id
  const { products, currency } = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('')

  // const [image, setImage]=useState('');
  const fetchProductData = async () => {

    products.map((item) => {
      if (item._id === productId) {
        setProductData(item)
        setImage(item.image[0])
        console.log(item);
        return null;
      }
    })
  }

  useEffect(() => {
    fetchProductData();
  }, [productId])

  return productData ? (

    <div className="container pt-5">
      <div className="row ">

        <div className="col-lg-6 ">
          <div className="row">
            <div className="col-2 p-0">
              {productData.image.map((item, index) => (
                <img className='mb-2 img-fluid ' onClick={() => setImage(item)} src={item} key={index} alt="" />
              ))}
            </div>

            <div className="col-10">
              <img className=' w-100' src={image} alt="" />

            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <h2>
            {productData.name}
          </h2>

          <div className=' d-flex align-items-center gap-3'>

            <img src={assets.star_icon} alt="" />
            <img src={assets.star_icon} alt="" />
            <img src={assets.star_icon} alt="" />
            <img src={assets.star_icon} alt="" />
            <img src={assets.dull_star_icon} alt="" />
            <p >
              (122)
            </p>
          </div>

          <p className=' mt-1 fw-bold fs-4'>{currency} {productData.price}</p>
          <p className='  text-secondary'>
            {productData.Description}
          </p>

          <p>Select Size</p>
          <div className='d-flex gap-3'>
            {productData.Size.map((item, index) => (

              <button
                onClick={() => setSize(item)}
                key={index}
                className={`border border-secondary shadow-lg px-2 ${item === size ? 'border-success' : ''}`}
              >{item}

              </button>
            ))}
          </div>

          <button className=' bg-dark text-white py-2 px-4 mt-4'> ADD TO CART</button>

          <hr className='mt-5' />

          <div className=' text-secondary'>
            <p>100% Oringinal product.</p>
            <p>Cash on delivery is available on this product</p>
            <p>Easy return and exchange policy within 7 days</p>
          </div>
        </div>

      </div>

      {/* --------------------desctiption & Review section */}
      <div>

        <div className=' d-flex align-items-end mt-5 '>
          <p className='border py-2 px-3 fw-bold '> Description</p>
          <p className=' border py-2 px-3 '>
            Reviews(122)
          </p>
        </div>

        <div className=' text-secondary border p-5 '>
          <p>
            An e-commerce website is an online platform that facilitates the buying and selling of products or services over the internet. It serves as a virtual marketplace where businesses and individuals can showcase their products, interact with customers, and conduct transactions without the need for a physical presence. E-commerce websites have gained immense popularity due to their convenience, accessibility, and the global reach they offer
          </p>

          <p>
            E-commerce websites typically display products or services along with detailed descriptions, images, prices, and any available variations (e.g., sizes, colors). Each product usually has its own dedicated page with relevant information
          </p>
        </div>
      </div>



      <RelatedProducts category={productData.category} Sub_Category={productData.Sub_Category} />


    </div>

  ) : <div className=' opacity-0'>Loading...</div>
}

export default Product