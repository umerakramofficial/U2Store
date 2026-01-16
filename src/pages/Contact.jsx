import React, { useState } from 'react'

const Contact = () => {
  // 1. Sir wala Object State Pattern
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  // 2. Sir wala Dynamic Handle Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value }) 
  }

  // 3. Sir wala Handle Submit logic
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Message Sent Successfully! \nFrom: ${formData.name} \nSubject: ${formData.subject}`);
    // Form reset logic
    setFormData({ name: '', email: '', subject: '', message: '' });
  }

  return (
    <div className='min-h-screen bg-slate-50 px-6 py-20 font-sans antialiased relative overflow-hidden'>
        
        {/* Background Decorations */}
        <div className='absolute -bottom-20 -right-20 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl -z-10'></div>
        <div className='absolute -top-20 -left-20 w-96 h-96 bg-slate-200/40 rounded-full blur-3xl -z-10'></div>

        <div className='max-w-6xl mx-auto'>
            {/* Header Section */}
            <div className='text-center mb-16'>
                <span className='text-[10px] font-black uppercase tracking-[0.5em] text-indigo-600 mb-4 block'>
                    Get In Touch
                </span>
                <h1 className='text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tighter uppercase'>
                    Contact <span className='text-indigo-600'>Support</span>
                </h1>
                <p className='text-lg text-slate-500 max-w-xl mx-auto font-medium'>
                    Have questions? We are here to help you 24/7. Our dedicated team is ready to assist you.
                </p>
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-start'>
                
                {/* Left Side: Contact Info Cards */}
                <div className='flex flex-col gap-6'>
                    <div className='bg-white p-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-slate-100 flex items-center gap-6 group hover:shadow-indigo-100/20 transition-all duration-500'>
                        <div className='w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-xl text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500'>
                            <i className="ri-mail-line"></i>
                        </div>
                        <div>
                            <p className='font-black text-indigo-600 uppercase text-[9px] tracking-[0.3em] mb-1'>Email Us</p>
                            <p className='text-slate-900 text-lg font-bold tracking-tight'>support@u2store.com</p>
                        </div>
                    </div>

                    <div className='bg-white p-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-slate-100 flex items-center gap-6 group hover:shadow-indigo-100/20 transition-all duration-500'>
                        <div className='w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-xl text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500'>
                            <i className="ri-phone-line"></i>
                        </div>
                        <div>
                            <p className='font-black text-indigo-600 uppercase text-[9px] tracking-[0.3em] mb-1'>Call Us</p>
                            <p className='text-slate-900 text-lg font-bold tracking-tight'>+92 300 1234567</p>
                        </div>
                    </div>

                    {/* Online Status Badge */}
                    <div className='mt-4 flex items-center gap-3 px-6 py-3 bg-slate-950 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] w-fit shadow-xl shadow-slate-200'>
                        <span className='w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse'></span>
                        We are currently online
                    </div>
                </div>

                {/* Right Side: Professional Contact Form */}
                <div className='bg-white p-10 rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-slate-100'>
                    <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                            <div className='flex flex-col gap-2'>
                                <label className='text-[10px] font-black uppercase tracking-widest text-indigo-600 ml-1'>Full Name</label>
                                <input 
                                    name="name" 
                                    value={formData.name} 
                                    onChange={handleChange}
                                    type="text" 
                                    placeholder="Your Name"
                                    className='w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all font-medium text-slate-900' 
                                    required 
                                />
                            </div>
                            <div className='flex flex-col gap-2'>
                                <label className='text-[10px] font-black uppercase tracking-widest text-indigo-600 ml-1'>Email</label>
                                <input 
                                    name="email" 
                                    value={formData.email} 
                                    onChange={handleChange}
                                    type="email" 
                                    placeholder="Your Email"
                                    className='w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all font-medium text-slate-900' 
                                    required 
                                />
                            </div>
                        </div>

                        <div className='flex flex-col gap-2'>
                            <label className='text-[10px] font-black uppercase tracking-widest text-indigo-600 ml-1'>Subject</label>
                            <input 
                                name="subject" 
                                value={formData.subject} 
                                onChange={handleChange}
                                type="text" 
                                placeholder="How can we help?"
                                className='w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all font-medium text-slate-900' 
                                required 
                            />
                        </div>

                        <div className='flex flex-col gap-2'>
                            <label className='text-[10px] font-black uppercase tracking-widest text-indigo-600 ml-1'>Message</label>
                            <textarea 
                                name="message" 
                                value={formData.message} 
                                onChange={handleChange}
                                rows="4"
                                placeholder="Write your message here..."
                                className='w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all font-medium text-slate-900 resize-none' 
                                required 
                            ></textarea>
                        </div>

                        <button type="submit" className='bg-slate-950 text-white font-black py-5 rounded-2xl mt-4 hover:bg-indigo-600 transition-all duration-500 shadow-xl shadow-slate-200 active:scale-95 text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-3'>
                            <i className="ri-send-plane-fill text-base"></i>
                            Send Message
                        </button>
                    </form>
                </div>

            </div>
        </div>
    </div>
  )
}

export default Contact