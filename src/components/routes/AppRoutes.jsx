// src/routes/AppRoutes.jsx
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Shop from "../pages/Shop";
import Blog from "../pages/Blog";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Layout from "../layouts/Layout";
import Account from "../pages/Account";
import SignUp from "../pages/SignUp";
import AddToCart from "../pages/AddToCart";
import Home from "../pages/Home";
import HeroBanner from '../layouts/HeroBanner'
import ShopByCategory from "../layouts/ShopByCategory";
import Category from "../layouts/Category";
import FeaturedProduct from "../layouts/FeaturedProduct";
import FeaturedBrand from "../layouts/FeaturedBrand";
import Footer from "../layouts/Footer";
import ProductDetail from "../pages/ProductDetail";
import CheckOut from "../pages/CheckOut";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <div>
          <Home />
          <HeroBanner />
          <ShopByCategory />
          <Category />
          <FeaturedProduct/>
          <FeaturedBrand/>
          <Footer/>
        </div>
      },
      {
        path: "/shop",
        element: <Shop />,
      },
      {
        path: "/blog",
        element: <Blog />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/account",
        element: <Account />,
      },
      {
        path: "/signup",
        element: <SignUp />,
      },
      {
        path: "/addtocart",
        element: <AddToCart />,
      },
     
       {
        path: "/productdetail/:id",
        element: <ProductDetail />,
      },
      {
        path:"/checkout",
        element:<CheckOut/>
      }
    ],
  },
]);

const AppRoutes = () => {
  return (
    <>
        <RouterProvider router={router} />
    </>
  )

};

export default AppRoutes;
