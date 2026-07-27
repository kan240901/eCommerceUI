import React from 'react'
import './ProductCard.css'
import { useNavigate } from 'react-router-dom'

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  return (
    <div onClick={()=>{navigate(`/product/${5}`)}} className="productCard w-[15rem] transition-all cursor-pointer rounded-lg m-2 border border-gray-200">
      <div className="h-[20rem]">
        <img className="w-full h-full object-cover object-left-top" src={product.imageUrl} alt={product.brand} />
      </div>
      <div className="textPart items-center p-4 bg-white">
        <div>
          <p className="font-bold text-gray-600">{product.brand}</p>
          <p className="text-lg">{product.description}</p>
        </div>
        <div className="flex items-center space-x-2 mt-2 text-lg">
          <p className="font-semibold">₹{product.discountedPrice}</p>
          <p className=" text-gray-500 line-through opacity-70">₹{product.price}</p>
          <p className=" text-green-500 font-semibold">{product.discountPercent}% OFF</p>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
