import React from 'react'

const Title = ({text1,text2}) => {
  return (
    <div className='d-flex align-items-center gap-3  d-inline'>
        <p className='fs-1'>

            {text1}
            <span>

           {text2}
            </span>
        </p>
        <p>

        </p>
    </div>
  )
}

export default Title