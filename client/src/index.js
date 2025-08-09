import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from './Component/Pages/Home/Home';
import About from './Component/Pages/About/About';
import Contact from './Component/Pages/Contact/Contact';
import Login from './Component/Pages/Login/Login';
import Register from './Component/Pages/Register/Register';
import ErrorPage from './Component/Pages/Error/ErrorPage';
import ForgotPassword from './Component/Pages/Forgot-Password/Forgot-Password';
import Category from './Component/Pages/Category/Category';
import AdminDashboard from './Component/Admin/AdminDashboard';
import ClientDashboard from './Component/Client/ClientDashboard';
import AdminHome from './Component/Admin/AdminHome/AdminHome';
import Service from './Component/Admin/Service/Service';
import Booking from './Component/Admin/Booking/Booking';
import User from './Component/Admin/User/User';
import Artist from './Component/Admin/Artist/Artist';
import Gallery from './Component/Admin/Gallery/Gallery';
 
import Payments from './Component/Admin/Payments/Payments';
import Notification from './Component/Admin/Notification/Notification';
import AddWork from './Component/Admin/WorkImg/AddWork';
import TrtNow from './Component/Admin/TryNow/TrtNow';
import CategoryDetail from './Component/Client/CategoryDetail/CategoryDetail';
import CategoryForm from './Component/Admin/CategoryForm/CategoryForm';
import BookingForm from './Component/Client/Booking/BookingForm';
import AboutDetail from './Component/Client/AboutDetail/AboutDetail';
import ArtistDetail from './Component/Client/ArtistDetail/ArtistDetail';
import ClientTeam from './Component/Client/Team/ClientTeam';
import ClientAbout from './Component/Client/ClientAbout/ClientAbout';
import ClientGallery from './Component/Client/ClientGallery/ClientGallery';
 
import Notifications from './Component/Client/Notification/Notifications';
import Reviews from './Component/Admin/Reviews/Reviews';

const router = createBrowserRouter([
  {
    path: "/",  
    element: <App />,  
    errorElement: <ErrorPage />,  
    children: [
      { path: "home", element: <Home /> },
      { path: "category", element: <Category /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
    ],
  },
  { path: "login", element: <Login /> },
  { path: "register", element: <Register /> },
  { path: "forgot-password", element: <ForgotPassword /> },
  {
    path: "admin-dashboard",
    element: <AdminDashboard />,
    children: [
      { path: "adminhome", element: <AdminHome /> },
      { path: "categorys", element: <CategoryForm /> },
      { path: "service", element: <Service /> },
      { path: "booking", element: <Booking /> },
      { path: "user", element: <User /> },
      { path: "artist", element: <Artist /> },
      { path: "addwork", element: <AddWork /> },
      { path: "trynow", element: <TrtNow /> },
      { path: "gallery", element: <Gallery /> },
      { path: "reviews", element: <Reviews/> },
      { path: "payment", element: <Payments /> },
      { path: "notification", element: <Notification /> }
    ]
  },
  {
    path: "client-dashboard",
    element: <ClientDashboard />,
    children: [
      { path: "category", element: <Category /> },
      { path: "clientabout", element: <ClientAbout/> },
     
      { path: "categorydetail/:id", element: <CategoryDetail /> },
      { path: "booking", element: <BookingForm /> },
      { path: "about-detail", element: <AboutDetail /> },
      { path:"clientteam",element:<ClientTeam/>},
      { path: "artist/:id", element: <ArtistDetail/> } ,
      {path:"clientgallery",element:<ClientGallery/>},
      {path:"notifications",element:<Notifications/>},
    ]
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);

reportWebVitals();
