import React from 'react'
import { toast } from 'react-hot-toast';



function CartItem({ cart, count, setcart  }) {

    const RemoveHandler = (id) => {
        const arr = cart.filter((product) => product.id !== id);
        setcart(arr);
        toast.error("Removed From Cart")

    }

    return (

        <div>

        
        <div className=' flex  ml-[3rem] mr-[3rem] justify-evenly '>
            <div className=' flex flex-col mt-10'>   

                {

                    cart.map((product) => {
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
                                            <button className=' bg-red-500 text-white p-5 border-2 rounded-lg ml-5 mb-5' onClick={() => RemoveHandler(product.id)}>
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

            <div className='flex flex-col items-center h-screen mt-10'>
                < div className=' mt-10 mr-[15rem] text-green-700 '>
                    <h5 className='text-xl mt-1'>
                        Your cart
                    </h5>
                    <h1 className=' text-4xl'>
                        Summary
                    </h1>

                    <p className=' mt-3'>
                        Total items:  {count}
                    <h2>
                        TotalAmount:$
                        {
                            cart.map(product => product.price).reduce((total, value) => total + value, 0)
                        } 
                    </h2>

                    </p>
                  
                </div>
            </div>
        </div>

        </div>
      


    )

}

export default CartItem
