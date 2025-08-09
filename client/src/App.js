import React from 'react';
import { Outlet } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './Component/Navbar/Navbar';
import Home from './Component/Pages/Home/Home';
import About from './Component/Pages/About/About';
import Category from './Component/Pages/Category/Category';
 
import Team from './Component/Pages/Team/Team';
import Work from './Component/Pages/Works/Work';
import Try from './Component/Pages/Try/Try';
import GalleryModel from './Component/Pages/GalleryModel/GalleryModel';
import ContactForm from './Component/Client/ClientContact/ClientContactForm';
import ClientReviews from './Component/Client/ClientReview/ClientReview';
 




const App = () => {
  return (
    <div>
      <Navbar/>
      <Outlet/>
      <div id="home">
        <Home/>
      </div>
      <div id="category">
        <Category/>
      </div>
      <div id="about">
        <About/>
      </div>
       <div id="team">
        <Team/>
       </div>
       <div id="work">
         <Work/>
       </div>
       <div id='gallery'>
        <GalleryModel/>
       </div>
       <div>
        <ClientReviews/>
       </div>
       <div id='try'>
        <Try/>
       </div>
      <div id="contact">
         <ContactForm/>
      </div>
      
     
    </div>
  );
};

export default App;
