import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Final from './Final';
import Form from './Form';
import Todo from './Todo';
import Header from './Header';
import Aipshop from './Aipshop';
import Shoppingcart from './Shoppingcart';

const Home = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Final />} />
        <Route path="/todo" element={<Todo />} />
        <Route path="/form" element={<Form />} />
        <Route path="/Aipshop" element={<Aipshop />} />
        <Route path="/shoppingcart" element={<Shoppingcart />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Home;