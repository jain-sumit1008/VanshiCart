import React from 'react'
import { useAppContext } from '../context/AppContext'
import ProductCard from './ProductCard';

const BestSeller = () => {
const { product } = useAppContext();
  return (
    <div className='mt-16'>
      <p className='text-2xl md-3xl font-medium'> Best Seller </p>
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mt-6'>
        {product.slice(0,5).map((product, index)=>(
    <ProductCard key={index} product={product}/>
))}
      </div>
    </div>
  )
}

export default BestSeller
