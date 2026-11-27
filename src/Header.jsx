import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <nav className="bg-fuchsia-900 p-4 text-white">
      <ul className="flex flex-wrap items-center justify-center gap-5">
        <li>
          <Link to="/" className="hover:underline">Home</Link>
        </li>
        <li>
          <Link to="/form" className="hover:underline">Form</Link>
        </li>
        <li>
          <Link to="/todo" className="hover:underline">Todo</Link>
        </li>
        <li>
          <Link to="/Aipshop" className="hover:underline">Aipshop</Link>
        </li>
        <li>
          <Link to="/shoppingcart" className="hover:underline">Shoppingcart</Link>
        </li>
        <li>
          <Link
            to="/login"
            className="text-black bg-white py-2 px-3 rounded font-medium hover:bg-gray-100 inline-block"
          >
            Login
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Header;