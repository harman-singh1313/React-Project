import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import LatestCollection from './LatestCollection';
import ProductItem from './ProductItem';

const BestSeller = () => {
    const { products } = useContext(ShopContext);
    const [BestSeller, setBestSeller] = useState([]);

    useEffect(() => {
        const bestProduct = products.filter((item) => (item.BestSeller));  // fileter check the value is true and pick first 6 items
        setBestSeller(bestProduct.slice(0, 6))
    }, [])
    return (
        <div>

            <div className='py-5 text-center d-flex justify-content-center flex-column'>
                <div className='m-auto'>

                    <Title text1={"BEST"} text2={"SELLERS"} />
                </div>

                <div>

                    <p>
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Deserunt nobis odit iusto inventore.
                    </p>
                </div>
            </div>

            <div className="container">
                <div className="row">
                    {BestSeller.map((item, index) => (
                        <div key={index} className="col-6 col-md-4 col-lg-2">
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

        </div>
    )
}

export default BestSeller