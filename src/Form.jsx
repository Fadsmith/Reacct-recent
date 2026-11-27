import React, { useState } from 'react'

const Form = () => {
  const [formData, setfromData]= useState({
    name:'',
    phoneNumber:'',
    Password:''
  })
  const[errors, setErrors] =useState({})

  
  const Validateform =() =>{
    const newErrors ={}
    if(formData.name.trim() ===""){
      newErrors.name ="Full is required"
    }
    if(formData.phoneNumber.trim()===""){
      newErrors.phoneNumber ="Phone is required" 
    }
    if(formData.Password.trim() ===""){
      newErrors.Password ="passwors is required"
    }
    setErrors(newErrors)
    return object.keys(newErrors).length === 0
  }
  const handleSubmission =(e) => {
    e.preventDefault()
    console.log(errors)

    if(Validateform()){
      console.log('form is vaildated, so it is submitted')
    }
  }

  return (
    <div className='flex items-center justify-center min-h-screen p-4 bg-slate-950 text-slate-100'>
     
        <form className='flex flex-col gap-5 w-full max-w-md p-8 border border-slate-800 rounded-2xl bg-slate-900/90 shadow-2xl backdrop-blur-sm' onSubmit={handleSubmission}>
          <div className='flex flex-col gap-1.5'>
              <label className='text-sm font-medium text-slate-300'>Full name: {formData.name}</label>
             <input 
               type="text" placeholder='Smith' value={formData.name} onChange={(e)=>setfromData({...formData,name: e.target.value})}
               className='w-full px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-950/60 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all' 
             />
             {errors.name && <p className='text-xs font-medium text-rose-400 mt-0.5'>{errors.name}</p>}
          </div>
          <div className='flex flex-col gap-1.5'>
              <label className='text-sm font-medium text-slate-300'>Phone number: {formData.phoneNumber}</label>
             <input 
               type="number" placeholder='08084431888' value={formData.phoneNumber} onChange={(e)=>setfromData({...formData,phoneNumber: e.target.value})}
               className='w-full px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-950/60 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all' 
             />
             {errors.phoneNumber && <p className='text-xs font-medium text-rose-400 mt-0.5'>{errors.phoneNumber}</p>}
          </div>
          <div className='flex flex-col gap-1.5'>
              <label className='text-sm font-medium text-slate-300'>Password: {formData.Password}</label>
              <input 
               type="password" placeholder='729514' value={formData.Password} onChange={(e)=>setfromData({...formData,Password: e.target.value})}
               className='w-full px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-950/60 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all' />
                  {errors.Password && <p className='text-xs font-medium text-rose-400 mt-0.5'>{errors.Password}</p> }
          </div>
          <button className='w-full py-3 mt-2 font-semibold text-white rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] shadow-lg shadow-indigo-500/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all cursor-pointer'>
            Submit
          </button>
        </form>
    </div>
  )
}

export default Form