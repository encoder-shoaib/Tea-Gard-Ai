import {
  createBrowserRouter,
} from "react-router-dom";
import Home from "../pages/HomePages/Home";
import MainLayout from "../Layout/MainLayout";
import AboutProject from "../pages/AboutProject/AboutProject";
import AboutUs from "../pages/AboutUs/AboutUs";
import ContactUs from "../pages/ContactUs/ContactUs";
const Router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
      {
        path: '/',
        element: <Home></Home>
      },
      {
        path: '/aboutUs',
        element:<AboutUs></AboutUs>
      },
      {
        path: '/aboutProject',
        element:<AboutProject></AboutProject>
      },
      {
        path: '/ContactUs',
        element:<ContactUs></ContactUs>
      }
    ]
  },
]);

export default Router;