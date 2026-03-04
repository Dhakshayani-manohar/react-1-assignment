import React,{useState} from 'react'
import {product} from '../data/products';

function Products() {
   const [stock, setStock] = useState(false);
    
   const dataproducts = stock ? product.filter((item)=>item.stock>0):product;

  return (
    <div className='max-w-6xl mx-auto p-6'>
      <h1 className='text-3xl font-bold text-center mb-8'>Our Products</h1>
      <div className="mb-6 flex items-center gap-2 justify-center">
        <input
          type="checkbox"
          checked={stock}
          onChange={() => setStock(prev => !prev)}
        />
        <label>Show In Stock Only</label>
      </div>

      <div className='grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3'>
        {
            dataproducts.map((data)=>(
             <div key={data.id} className='bg-amber-300 shadow-md rounded-lg p-4 mt-3'>
                <div className='aspect-square w-full overflow-hidden'>
                <img src={data.image} alt="image-products" className='w-full h-full object-cover rounded'/>
                </div>
                <h3 className='font-bold text-3xl text-center m-4 '>{data.tittle}</h3>
                {data.stock>0 ?(<p className='text-green-600 font-medium text-center bg-green-300 rounded-full py-1 m-3'>Available</p>):<p className='text-red-600 font-medium text-center  bg-red-300 rounded-full py-1 m-3'>Unavailable</p>}
                <div className='flex justify-between items-center'>
                <p className='text-blue-900 font-bold text-xl m-3'> $ {data.price}</p>
                <button className='bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-900 transition duration-300 cursor-pointer'>view products</button>
                </div>
             </div>

            ))
        }

      </div>
    </div>
  )
}

export default Products
