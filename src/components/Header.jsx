import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import CartContext from '../context/CartContext'

const Header = () => {
  const { cart, setCategory } = useContext(CartContext)
  return (
    <header className='w-full font-sans antialiased'>
      
      {/* ANNOUNCEMENT BAR */}
      <div className='bg-indigo-600 text-white py-2 px-6 text-center border-b border-indigo-500/10'>
        <p className='text-[10px] font-black uppercase tracking-[0.3em]'>
          Free shipping on all orders over $50 — Limited Time Offer
        </p>
      </div>

      {/* NAVIGATION BAR */}
      <nav className='sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-100 py-2 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4'>
        
        {/* Store Name */}
        <Link to="/" onClick={() => setCategory('all')} className='group'>
          <h2 className='text-2xl font-black uppercase tracking-tighter text-slate-900'>
            U2<span className='text-indigo-600 group-hover:text-indigo-500 transition-colors'>STORE</span>
          </h2>
        </Link>
        
        {/* Navigation Links */}
        <div className='flex flex-wrap justify-center gap-8 md:gap-12 text-[12px] font-medium uppercase tracking-[0.2em] text-slate-500 items-center'>
          <Link 
            to='/' 
            onClick={() => setCategory('all')} 
            className='hover:text-indigo-600 transition-all duration-300 relative after:content-[""] after:absolute after:w-0 after:h-[1px] after:bg-indigo-600 after:left-0 after:-bottom-1 hover:after:w-full after:transition-all'
          >
            Home
          </Link>

          <Link 
            to='/product' 
            onClick={() => setCategory('all')} 
            className='hover:text-indigo-600 transition-all duration-300 relative after:content-[""] after:absolute after:w-0 after:h-[1px] after:bg-indigo-600 after:left-0 after:-bottom-1 hover:after:w-full after:transition-all'
          >
            Products
          </Link>

          <Link to='/about' className='hover:text-indigo-600 transition-all tracking-widest'>About</Link>
          <Link to='/contact' className='hover:text-indigo-600 transition-all tracking-widest'>Contact</Link>
          
          {/* Cart Icon */}
          <Link 
            to='/cart' 
            className='relative flex items-center justify-center p-3 bg-slate-900 text-white rounded-full hover:bg-indigo-600 transition-all shadow-lg shadow-slate-200 active:scale-90'
          >
            <i className="ri-shopping-cart-2-line text-xl"></i>
            
            {cart.length > 0 && (
              <span className='absolute -top-1 -right-1 bg-indigo-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-[9px] font-black border-2 border-white animate-in zoom-in duration-300'>
                {cart.length}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  )
}

export default Header