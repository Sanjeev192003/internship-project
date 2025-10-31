import logo from './logo.svg';
import './App.css';
import {BrowserRouter, Route, Router, Routes } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Appointment from './pages/Appointment';
import Tablet from './pages/Tablet';
import Contect from './pages/Contect';

function App() {
  return (

    <BrowserRouter>
    <Routes>
      <Route path='/' element= {<Home/>}></Route>
      {/* <Route path='/about' element={<About/>}></Route> */}
      <Route path='/appointment' element={<Appointment/>}></Route>
      <Route path='/tablet' element={<Tablet/>}></Route>
      <Route path='/contect' element={<Contect/>}></Route>
    </Routes>
    </BrowserRouter>
   
  );
}

export default App;
