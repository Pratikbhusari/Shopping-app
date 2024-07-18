import React from 'react'

function ItemDetail( {cart , ItemDetail}) {
  return (
    <div>
         {

ItemDetail.map((product) => {
    return (
        <div className=' flex justify-evenly mt-5'>
            <div className='flex   mr-[10rem] ml-[10rem] mt-10'>
                <div>
                    <img src={product.image} alt='Error' className='w-[20rem] h-[10rem]' />
                </div>
                <div className=' flex flex-col'>

                    <h1 className=' ml-[3rem] text-[1.5rem]'>
                        {product.title}
                    </h1>
                    <p className='  ml-10 p-5 text-[1rem]'>
                        {product.description}
                    </p>
                    <div className=' flex ml-10'>

                        <p className=' ml-[4rem] text-[1rem] text-green-700'>
                            $ {product.price}
                        </p>
                        <button className=' bg-red-500 text-white p-2 rounded-lg ml-5 mb-5 '>
                            Delete Item

                        </button>
                    </div>

                    <div className=' w-full h-1 rounded-lg bg-gray-800'>
                    </div>
                </div>

            </div>


        </div>


    )
})


}
      
    </div>
  )
}

export default ItemDetail

