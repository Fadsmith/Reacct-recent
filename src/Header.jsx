import React from 'react'

const Header = () => {
  return (
    <nav className="bg-fuchsia-900 p-4 text-white">
        <ul className="flex flex-wrap items-center justify-center gap-5">
          <li>
            <a href="/" className="hover:underline">Home</a>
          </li>
          <li>
            <a href="/form" className="hover:underline">Form</a>
          </li>
          <li>
            <a href="/todo" className="hover:underline">Todo</a>
          </li>
          <li>
            <a href="/Aipshop" className="hover:underline">Aipshop</a>
          </li>
             <li>
            <a href="/Shoppingcart" className="hover:underline">Shoppingcart</a>
          </li>
          <li>
            <a
              href="/login"
              className="text-black bg-white py-2 px-3 rounded font-medium hover:bg-gray-100 inline-block"
            >
              Login
            </a>
          </li>
        </ul>
      </nav>
  )
}

export default Header
