import React from 'react';
import ClientNavbar from './ClientNavbar/ClientNavbar';
import { Outlet, useLocation } from 'react-router-dom';
import ClientHome from './ClientHome/ClientHome';
import ClientCategory from './ClientCategory/ClientCategory';
import ClientAbout from './ClientAbout/ClientAbout';
import ClientTeam from './Team/ClientTeam';
import ClientGallery from './ClientGallery/ClientGallery';
import ContactForm from './ClientContact/ClientContactForm';
import ClientReviews from './ClientReview/ClientReview';
 

const ClientDashboard = () => {
  const location = useLocation();

  return (
    <div className='client-dashboard'>
      <ClientNavbar />
      
     
      {location.pathname === "/client-dashboard" && (
        <>
          <ClientHome />
          <ClientCategory />
          <ClientAbout/>
          <ClientTeam/>
          <ClientGallery/>
          <ClientReviews/>
          <ContactForm/>
        </>
      )}
      
      
      <Outlet />
    </div>
  );
};

export default ClientDashboard;
