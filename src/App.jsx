import AppRoutes from "./components/routes/AppRoutes"
import { ProductProvider } from "./components/context/ProductProvider";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AOS from 'aos'
import { useEffect } from "react";
import "aos/dist/aos.css";

const App = () => {
  useEffect(()=>{
    AOS.init({
      duration: 1000,  // animation duration
      once: false, 
    })
  },[])
  return (
    <>
      <ProductProvider>
        <AppRoutes />
        <ToastContainer
          position="top-center"
          autoClose={2000}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          pauseOnHover
          theme="colored"
        />
      </ProductProvider>
    </>
  )
}

export default App