import React, { useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import CartContext from '../context/CartContext'

const Checkout = () => {
  const { cart } = useContext(CartContext)

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    phone: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  })

  const [paymentMethod, setPaymentMethod] = useState('COD')

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value }) 
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    let message = `Order Confirmed! \nName: ${formData.fullName}\nPayment: ${paymentMethod}\nTotal Items: ${cart.length}`;
    
    if(paymentMethod === 'Advance') {
      message += `\nCard Ending In: ${formData.cardNumber.slice(-4)}`;
    }
    
    alert(message);
  }

  return (
    <div className='p-8 md:p-16 bg-slate-50 min-h-screen font-sans'>

  
      <div className='max-w-6xl mx-auto mb-16 text-center'>
        <span className='text-[10px] font-black uppercase tracking-[0.4em] text-indigo-600 mb-2 block'>Secure Payment</span>
        <h1 className='text-5xl font-black text-slate-900 tracking-tighter uppercase'>Checkout</h1>
        <div className='h-1.5 w-12 bg-indigo-600 mx-auto mt-4 rounded-full'></div>
      </div>
      
      <div className='max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start'>
        
        
        <div className='lg:col-span-7 bg-white p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-slate-100'>
          
          <form onSubmit={handleSubmit} className='flex flex-col gap-10'>
            
        

            <div>

              <h2 className='text-sm font-black uppercase tracking-widest text-slate-400 mb-8 flex items-center gap-3'>
                <span className='w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-900'>1</span>
                Shipping Information
              </h2>


              <div className='flex flex-col gap-6'>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>


                  <div className='flex flex-col gap-2'>
                    <label className='text-[10px] font-black uppercase tracking-widest text-indigo-600 ml-1'>Full Name</label>
                    <input name="fullName" value={formData.fullName} onChange={handleChange} type="text" placeholder="Enter Your Full Name" className='w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-all font-medium text-slate-900' required />
                  </div>


                  <div className='flex flex-col gap-2'>
                    <label className='text-[10px] font-black uppercase tracking-widest text-indigo-600 ml-1'>Email Address</label>
                    <input name="email" value={formData.email} onChange={handleChange} type="email" placeholder="abc@gmail.com" className='w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-all font-medium text-slate-900' required />
                  </div>


                </div>


                <div className='flex flex-col gap-2'>
                  <label className='text-[10px] font-black uppercase tracking-widest text-indigo-600 ml-1'>Address</label>
                  <input name="address" value={formData.address} onChange={handleChange} type="text" placeholder="House no, Street no, Area" className='w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-all font-medium text-slate-900' required />
                </div>


                <div className='grid grid-cols-2 gap-6'>


                  <div className='flex flex-col gap-2'>
                    <label className='text-[10px] font-black uppercase tracking-widest text-indigo-600 ml-1'>City</label>
                    <input name="city" value={formData.city} onChange={handleChange} type="text" placeholder="Enter Your City" className='w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-all font-medium text-slate-900' required />
                  </div>


                  <div className='flex flex-col gap-2'>
                    <label className='text-[10px] font-black uppercase tracking-widest text-indigo-600 ml-1'>Phone</label>
                    <input name="phone" value={formData.phone} onChange={handleChange} type="number" placeholder="Enter Your Phone Number" className='w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-all font-medium text-slate-900' required />
                  </div>



                </div>
              </div>
            </div>

            <div>


              <h2 className='text-sm font-black uppercase tracking-widest text-slate-400 mb-8 flex items-center gap-3'>
                <span className='w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-900'>2</span>
                Payment Method
              </h2>
              
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-8'>

                <div 
                  onClick={() => setPaymentMethod('COD')}
                  className={`p-6 rounded-[2rem] border-2 cursor-pointer transition-all flex items-center gap-4 ${paymentMethod === 'COD' ? 'border-indigo-600 bg-indigo-50/50' : 'border-slate-100 bg-slate-50 hover:border-slate-200'}`}
                >

                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'COD' ? 'border-indigo-600' : 'border-slate-300'}`}>
                    {paymentMethod === 'COD' && <div className='w-2.5 h-2.5 bg-indigo-600 rounded-full'></div>}
                  </div>


                  <div>
                    <h3 className='font-black text-slate-900 uppercase text-[10px] tracking-widest'>Cash on Delivery</h3>
                    <p className='text-[9px] text-slate-500 font-bold uppercase mt-0.5'>Pay at your doorstep</p>
                  </div>


                </div>

                <div 
                  onClick={() => setPaymentMethod('Advance')}
                  className={`p-6 rounded-[2rem] border-2 cursor-pointer transition-all flex items-center gap-4 ${paymentMethod === 'Advance' ? 'border-indigo-600 bg-indigo-50/50' : 'border-slate-100 bg-slate-50 hover:border-slate-200'}`}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'Advance' ? 'border-indigo-600' : 'border-slate-300'}`}>
                    {paymentMethod === 'Advance' && <div className='w-2.5 h-2.5 bg-indigo-600 rounded-full'></div>}
                  </div>
                  <div>
                    <h3 className='font-black text-slate-900 uppercase text-[10px] tracking-widest'>Advance Payment</h3>
                    <p className='text-[9px] text-slate-500 font-bold uppercase mt-0.5'>Card / Digital Wallets</p>
                  </div>
                </div>
              </div>


              {paymentMethod === 'Advance' && (
                <div className='p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 flex flex-col gap-6 animate-pulse-once'>
                  <div className='flex flex-col gap-2'>
                    <label className='text-[10px] font-black uppercase tracking-widest text-indigo-600 ml-1'>Card Number</label>
                    <input 
                      name="cardNumber" 
                      value={formData.cardNumber} 
                      onChange={handleChange} 
                      type="text" 
                      placeholder="0000 0000 0000 0000" 
                      className='w-full p-4 bg-white border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-all font-medium text-slate-900' 
                      required={paymentMethod === 'Advance'}
                    />
                  </div>
                  <div className='grid grid-cols-2 gap-6'>
                    <div className='flex flex-col gap-2'>
                      <label className='text-[10px] font-black uppercase tracking-widest text-indigo-600 ml-1'>Expiry</label>
                      <input 
                        name="expiry" 
                        value={formData.expiry} 
                        onChange={handleChange} 
                        type="text" 
                        placeholder="MM/YY" 
                        className='w-full p-4 bg-white border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-all font-medium text-slate-900' 
                        required={paymentMethod === 'Advance'}
                      />
                    </div>
                    <div className='flex flex-col gap-2'>
                      <label className='text-[10px] font-black uppercase tracking-widest text-indigo-600 ml-1'>CVV</label>
                      <input 
                        name="cvv" 
                        value={formData.cvv} 
                        onChange={handleChange} 
                        type="password" 
                        placeholder="***" 
                        className='w-full p-4 bg-white border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-all font-medium text-slate-900' 
                        required={paymentMethod === 'Advance'}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button type="submit" className='bg-slate-900 text-white font-black py-5 rounded-2xl hover:bg-indigo-600 transition-all duration-500 shadow-xl shadow-slate-200 active:scale-95 text-xs uppercase tracking-[0.2em]'>
              CONFIRM & PLACE ORDER
            </button>
          </form>
        </div>

      
        <div className='lg:col-span-5 bg-slate-950 text-white p-10 rounded-[3rem] shadow-2xl sticky top-32'>

          <h2 className='text-[10px] font-black uppercase tracking-[0.4em] text-indigo-400 mb-8'>Your Order</h2>

          <div className='flex flex-col gap-4 max-h-[350px] overflow-y-auto pr-4 custom-scrollbar'>
            {cart.map((item, index) => (
              <div key={index} className='flex justify-between items-center bg-slate-900/50 border border-slate-800 p-4 rounded-2xl group hover:border-indigo-500/50 transition-all'>

                <div className='flex items-center gap-4'>

                  <div className='w-14 h-14 bg-white rounded-xl flex items-center justify-center p-2 group-hover:scale-105 transition-transform'>
                    <img src={item.image} alt="" className='w-full h-full object-contain' />
                  </div>

                  <div>
                    <p className='text-xs font-bold line-clamp-1 w-32 text-slate-300'>{item.title}</p>
                    <p className='text-indigo-400 font-black text-sm mt-0.5'>${item.price}</p>
                  </div>

                </div>

                <div className='h-8 w-[1px] bg-slate-800 mx-2'/>

                <p className='text-[10px] font-black text-slate-500'>x 1</p>

              </div>
            ))}
          </div>
          
          <div className='mt-10 pt-8 border-t border-slate-800'>
            <div className='flex justify-between items-center mb-2'>
              <span className='text-[10px] font-black uppercase tracking-widest text-slate-500'>Total Items</span>
              <span className='font-bold'>{cart.length}</span>
            </div>
            <div className='flex justify-between items-center'>
              <span className='text-sm font-black uppercase tracking-[0.2em]'>Grand Total</span>
              <span className='text-3xl font-black text-white tracking-tighter'>
                ${cart.reduce((acc, item) => acc + item.price, 0).toFixed(2)}
              </span>
            </div>
          </div>

          <Link to="/cart" className='block text-center mt-10 text-slate-500 hover:text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] transition-colors'>
            ← Modify Cart
          </Link>
        </div>

      </div>
    </div>
  )
}

export default Checkout