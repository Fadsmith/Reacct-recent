import React, { useState } from 'react'

const Shoppingcart = () => {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    description: '',
    image: null
  })

  const [errors, setErrors] = useState({})

  const [Products, setProduct] = useState([
    
  ])

  const Validateform = () => {
    const newErrors = {}
    if (formData.title.trim() === '') {
      newErrors.title = 'Product title is required'
    }
    if (formData.price.trim() === '') {
      newErrors.price = 'Product price is required'
    }
    if (formData.description.trim() === '') {
      newErrors.description = 'Product description is required'
    }
    if (!formData.image) {
      newErrors.image = 'Product image is required'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmission = (e) => {
    e.preventDefault()

    if (Validateform()) {
      const newProduct = {
        title: formData.title,
        price: formData.price,
        desc: formData.description,
        image: URL.createObjectURL(formData.image)
      }

      setProduct([...Products, newProduct])
      setFormData({
        title: '',
        price: '',
        description: '',
        image: null
      })
    }
  }

  return (
    <div className='flex flex-col items-center justify-center p-4 bg-white text-black'>
      <form
        className='flex flex-col gap-6 w-full max-w-md p-8 border-2 border-black rounded-none bg-white'
        onSubmit={handleSubmission}
      >
        <div className='flex flex-col gap-2'>
          <label className='text-xs font-bold uppercase text-black'>PRODUCT TITLE</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className='w-full px-4 py-2.5 border-2 border-black bg-white text-black placeholder-neutral-400 focus:outline-none focus:bg-neutral-100 transition-colors'
          />
          {errors.title && <p className='text-red-600 text-xs font-bold'>{errors.title}</p>}
        </div>

        <div className='flex flex-col gap-2'>
          <label className='text-xs font-bold tracking-widest uppercase text-black'>PRODUCT PRICE</label>
          <input
            type="text"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            className='w-full px-4 py-2.5 border-2 border-black bg-white text-black placeholder-neutral-400 focus:outline-none focus:bg-neutral-100 transition-colors'
          />
          {errors.price && <p className='text-red-600 text-xs font-bold'>{errors.price}</p>}
        </div>

        <div className='flex flex-col gap-2'>
          <label className='text-xs font-bold tracking-widest uppercase text-black'>PRODUCT DESCRIPTION</label>
          <textarea
            rows="3"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className='w-full px-4 py-2.5 border-2 border-black bg-white text-black placeholder-neutral-400 focus:outline-none focus:bg-neutral-100 transition-colors'
          />
          {errors.description && <p className='text-red-600 text-xs font-bold'>{errors.description}</p>}
        </div>

        <div className='flex flex-col gap-2'>
          <label className='text-xs font-bold text-black'>PRODUCT IMAGE</label>
          <input
            type="file"
            onChange={(e) => setFormData({ ...formData, image: e.target.files[0] })}
            className='w-full text-sm text-black border-2 border-black'
          />
          {errors.image && <p className='text-red-600 text-xs font-bold'>{errors.image}</p>}
        </div>

        <button
          type="submit"
          className='w-full px-4 py-2.5 border-2 border-black bg-black text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors cursor-pointer'
        >
          Submit
        </button>
      </form>

      <div className='w-[90%] m-auto mt-10 bg-amber-200 p-4'>
        {Products.length < 1 ? (
          <h1>Opps no product in cart</h1>
        ) : (
          <div className='flex flex-row flex-wrap justify-center gap-10'>
            {Products.map((product, uni) => (
              <div key={uni} className='bg-amber-400 rounded-md flex flex-col gap-2 items-center p-4'>
                <img src={product.image} alt={product.title} className='w-[200px] h-[100px] object-cover' />
                <h1>{product.title}</h1>
                <p>{product.price}</p>
                <p>{product.desc ?? product.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Shoppingcart