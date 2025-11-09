import React from 'react'

const Offers = () => {
    return (
        <div className='text-center mt-5 mb-3'>
            <h4>
                Subscribe now & get 20 % off
            </h4>

            <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae porro dolore obcaecati .
            </p>

            <form className='mt-4' action="">
                <input type="email" placeholder='Enter your email' className=' w-25 border-0 border-bottom border-dark'/>
                <button className='btn-dark ' type='submit'>SUBSCRIBE</button>
            </form>
        </div>
    )
}

export default Offers