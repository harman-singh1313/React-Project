import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';

const Collection = () => {

    const { products } = useContext(ShopContext);
    const [filterProducts, setFiterProducts] = useState([]);
    const [category, setCategory] = useState([]);   //stores which categories (checkboxes) the user selected.
    const [Sub_Category, setSub_Category] = useState([]);

    const [shortType, setShortTyper] = useState('relavent')  // relavent jo ki default value set kare a 

    // category function
    const toggleCategory = (e) => {  //e is represent event

        //e.target.value → checkbox di value (for example "men").
        //category.includes(...) → check karda ke already select hai ya nahi.
        if (category.includes(e.target.value)) {
            setCategory(prev => prev.filter(item => item !== e.target.value))  //jo already select a onu remove karna
        }
        else {
            setCategory(prev => [...prev, e.target.value]) //jo new option select hunda onu array vich add karna
        }
    }

    //Sub_Category function

    const toggleSub_Category = (e) => {
        if (Sub_Category.includes(e.target.value)) {
            setSub_Category(prev => prev.filter(item => item !== e.target.value))
        }

        else {
            setSub_Category(prev => [...prev, e.target.value])
        }
    }

    // apply/filter is  used to set data according to categorts
    const applyFilter = () => {
        let productsCopy = products.slice();

        if (category.length > 0) {
            productsCopy = productsCopy.filter(item => category.includes(item.category));
        }

        // Sub-category filter
        if (Sub_Category.length > 0) {
            productsCopy = productsCopy.filter(item => Sub_Category.includes(item.Sub_Category));
        }

        setFiterProducts(productsCopy)
    }

    const sortProducts = () => {
        let fpCopy = filterProducts.slice(); // slice ek array de copy bnae a jo ki original array na balde 

        switch (shortType) {
            case 'low-high':
                setFiterProducts(fpCopy.sort((a, b) => (a.price - b.price)))  //.sort js da array method a 

                break;

            case 'high-low':
                setFiterProducts(fpCopy.sort((a, b) => (b.price - a.price)))
                break;

            default:
                applyFilter();
                break;
        }
    }



    useEffect(() => {
        applyFilter();
    }, [category, Sub_Category]);


    // useEffect da matlab: jadon shortType da value change hove (user dropdown ch kuch hor select kare),
    // ohdo sortProducts() function automatic run ho jaave.

    useEffect(() => {
        sortProducts();
    }, [shortType])


    return (
        <div>


            <div className="container my-5">
                <div className="row  ">

                    <div className="col-lg-3 col-md-4 col-sm-5">

                        <h4>FILTERS</h4>

                        <div className="row d-flex flex-column justify-content-around my-5">

                            {/* Inner section 1 — Categories */}
                            <div className="col-12 mt-5">
                                {/* col-12 → always take full width inside parent, responsive already handled by parent */}
                                <div className="d-flex flex-column gap-3 shadow-sm border p-3">
                                    <h4>CATEGORIES</h4>

                                    <div className="form-check">
                                        <input type="checkbox" name="category" id="men" value={"men"} onChange={toggleCategory} />
                                        <label htmlFor="men">Men</label>
                                    </div>

                                    <div className="form-check">
                                        <input type="checkbox" name="category" id="women" value={"women"} onChange={toggleCategory} />
                                        <label htmlFor="women">Women</label>
                                    </div>

                                    <div className="form-check">
                                        <input type="checkbox" name="category" id="kids" value={"kids"} onChange={toggleCategory} />
                                        <label htmlFor="kids">Kids</label>
                                    </div>
                                </div>
                            </div>

                            {/* Inner section 2 — Types */}
                            <div className="col-12 mt-5">
                                <div className="d-flex flex-column gap-3 shadow-sm border p-3">
                                    <h4>TYPES</h4>

                                    <div className="form-check">
                                        <input type="checkbox" name="type" id="Topwear" value={"Topwear"} onChange={toggleSub_Category} />
                                        <label htmlFor="Topwear">Topwear</label>
                                    </div>

                                    <div className="form-check">
                                        <input type="checkbox" name="type" id="Bottomwear" value={"Bottomwear"} onChange={toggleSub_Category} />
                                        <label htmlFor="Bottomwear">Bottomwear</label>
                                    </div>

                                    <div className="form-check">
                                        <input type="checkbox" name="type" id="Winterwear" value={"Winterwear"} onChange={toggleSub_Category} />
                                        <label htmlFor="Winterwear">Winterwear</label>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>


                    <div className="col-lg-9 ">
                        <div className="row mb-5 justify-content-center ">
                            <div className="col-lg-8 ">

                                <Title text1={<span className=" text-muted me-2">ALL</span>} text2={"COLLECTIONS"} />

                            </div>

                            {/* // Product short */}
                            <div className="col-lg-4 mb-5 ">
                                <select onChange={(e) => setShortTyper(e.target.value)} name="" id="">  {/*onChange → jadon user option badalda hai,setShortType(e.target.value) ch nava value save ho janda hai. */}
                                    <option value="relavent">Sort by: Relavent</option>
                                    <option value="low-high">Sort by: Low to High</option>
                                    <option value="high-low">Sort by: High to Low</option>
                                </select>
                            </div>

                            {/* Map Products */}

                            <div className="container">
                                <div className="row d-flex flex-wrap">
                                    {
                                        filterProducts.map((item, index) => (
                                            <div className="col-lg-3 col-md-4 col-sm-5 col-6 mt-4">
                                                <ProductItem key={index}
                                                    name={item.name}
                                                    id={item._id}
                                                    price={item.price}
                                                    image={item.image}
                                                />
                                            </div>
                                        ))
                                    }


                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>



        </div>
    )
}

export default Collection