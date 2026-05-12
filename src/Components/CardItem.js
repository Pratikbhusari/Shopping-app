import React from 'react'
import { items } from '../data';



function CardItem({ products, addToCart , setProducts  ,  ItemDetail}) {



    const filterData =(elem)=>{

        const UpdatedItem = items.filter((products)=>{
            return products.category === elem;
        }) 
        setProducts(UpdatedItem);

    }

    return (
        <div>

        <div className=" flex  mt-14 gap-3 justify-center">
        <button className=" bg-black text-white border-4 rounded-md p-2" onClick={()=> setProducts(items)}> All</button>
        <button className="bg-black text-white border-4 rounded-md p-2" onClick={()=> filterData('electronics')}> electronics </button>
        <button className="bg-black text-white border-4 rounded-md p-2" onClick={()=> filterData('jewelery')}> jewelery </button>
        <button className="bg-black text-white border-4 rounded-md p-2" onClick={()=> filterData("men's clothing")}>men's clothing </button>
        <button className="bg-black text-white border-4 rounded-md p-2" onClick={()=> filterData("women's clothing")}>Women's clothing </button>


        </div>
        <div className=' mt-10'>
            <div className=" flex flex-wrap justify-around cursor-pointer ml-20 mr-20">
                {
                    products.map((product) => {
                        return (
                            <div className='w-[250px]  bg-opacity-80 rounded-md border-r-2 mt-4 hover:scale-110 translation duration-500 erase-in
                             bg-white' onClick={()=> ItemDetail(product)}>

                                <h1 className="text-black font-semibold text-lg leading-6 ml-2 mt-5">
                                    {

                                        product.title.length > 30 ?
                                            (product.title.substr(0, 30)) + "..." :
                                            (product.title)
                                    }
                                </h1>
                                {/* <div className='ml-12 mt-2'>
                                    <img src={product.image} alt='error' className='w-[90px] h-[90px]' />
                                </div> */}



                                <div className='p-4'>

                                    <p className='mt-4 text-black cursor-pointer'>
                                        {
                                            product.description.length > 90 ?
                                                (product.description.substr(0, 80)) + "..." :
                                                (product.description)
                                        }

                                    </p>
                                    <div className='flex  gap-4 mb-2 mt-5'>

                                        <p className=' text-green-700  mt-2 '>
                                            ${product.price}
                                        </p>
                                        <button className=' border-gray-900 rounded-lg border-2 p-2 hover:bg-green-700'
                                            onClick={() => addToCart(product)}>
                                            Add To Cart
                                        </button>

                                    </div>
                                </div>
                            </div>

                        )
                    })
                }

            </div>

        </div>
        </div>
    )
}

export default CardItem
