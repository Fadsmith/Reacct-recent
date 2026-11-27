import React, { useState } from 'react';
import Last from './Last';
import Emm from './Emm';
import Final from './Final';
import Form from "./Form";
import Todo from './Todo';
import Header from './Header';
import Aipshop from './Aipshop'
import Shoppingcart from "./Shoppingcart";
import { Route,Routes,BrowserRouter} from "react-router-dom";


const Home = () => {
  return (
    <BrowserRouter>
      <Header/>
      {/* {<Body/>} */}
     <Routes>
      <Route path='/' element={<Final/>}/>
      <Route path='/todo' element={<Todo/>}/>
      <Route path='/form' element={<Form/>}/>
      <Route path='/Aipshop' element={<Aipshop/>}/>
      <Route path='/shoppingcart' element={<Shoppingcart/>}/>

     </Routes>
    </BrowserRouter>
  );
};

export default Home; 