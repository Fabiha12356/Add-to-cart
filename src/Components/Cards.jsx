import axios from 'axios'
import React from 'react'
import { useState,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch,useSelector } from 'react-redux'
import { addtocart } from '../Feature/Addtocart/addToCartsSlice'

const Cards = () => {
const selector = useSelector((state)=> state.carts.cartsitems)
console.log(selector)

  const dispatch = useDispatch()
    let nav = useNavigate()
    let [cards,setCards] = useState([])

// let addcarts = ()=>{
//     console.log("okk")
//     nav('/carts')
// }


useEffect(()=>{
  
 async function getProduct() {
    let response = await axios.get('https://dummyjson.com/products')
    console.log(response.data.products)
    setCards(response.data.products)
} 

getProduct()
},[])

  return ( 
  <>
  <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Our Products
          </h1>
          <p className="text-gray-500 mt-1">
            Discover products you'll love.
          </p>
        </div>

        <p className="text-sm text-gray-500">
          Showing {cards.length} products
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

        {cards.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm
             overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <div className="relative bg-gray-100 h-56 overflow-hidden">
              <img
                src={item.images[0]}
                alt={item.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />

              <span className="absolute top-3 left-3 bg-indigo-600 text-white
               text-xs font-semibold px-3 py-1 rounded-full">
                Sale
              </span>

            
            </div>

            <div className="p-5">
              <p className="text-xs text-indigo-600 font-semibold uppercase tracking-wide">
                {item.category}
              </p>

              <h2 className="text-lg font-bold text-gray-800 mt-2 truncate">
                {item.title}
              </h2>

              <div className="flex items-center gap-1 mt-2 text-sm">
                <i className="fa-solid fa-star text-yellow-400"></i>
                <span className="font-semibold text-gray-700">
                  {item.rating}
                </span>
                <span className="text-gray-400">(120 reviews)</span>
              </div>

              <div className="flex items-center gap-2 mt-4">
                <span className="text-xl font-bold text-gray-900">
                  ${item.price}
                </span>
                <span className="text-sm text-gray-400 line-through">
                  ${item.oldPrice}
                </span>
              </div>

              <button onClick={()=> dispatch(addtocart(item))} className="w-full mt-5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
                <i className="fa-solid fa-cart-shopping"></i>
                Add to Cart
              </button>
            </div>
          </div>
        ))}

      </div>
    </div>
  </>
  )

}

export default Cards