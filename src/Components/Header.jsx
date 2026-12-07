import React from 'react'
import { Link,Routes,Route} from 'react-router-dom'
import Cards from './Cards'
import Carts from './Carts'

const Header = () => {
  return (
   <>
    <nav className="bg-white shadow-sm border-b border-gray-100 px-4 sm:px-8 py-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">

        <h1 className="text-xl sm:text-2xl font-bold text-indigo-600">
          Shop<span className="text-gray-900">Ease</span>
        </h1>

        <div className="flex items-center gap-5 sm:gap-8 text-sm sm:text-base text-gray-600 font-medium">

          <Link to={'/'} className="text-indigo-600 cursor-pointer">
               Products
          </Link>

          <Link to={'/carts'} className="cursor-pointer hover:text-indigo-600">
            Cart
          </Link>

          <span className="cursor-pointer hover:text-indigo-600">
            <i className="fa-solid fa-cart-shopping"></i>
            <span className="ml-2 bg-indigo-600 text-white text-xs px-2 py-1 rounded-full">
              0
            </span>
          </span>

        </div>
      </div>
    </nav>


<Routes>
    <Route path='/' element={<Cards/>}/>
    <Route path='/carts' element={<Carts/>}/>
</Routes>


   </>
 

  )
}

export default Header