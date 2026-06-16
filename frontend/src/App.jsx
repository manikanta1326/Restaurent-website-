import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import Cart from "./components/Cart";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ReservationForm from "./components/ReservationForm";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";
import Checkout from "./components/Checkout";

function App() {

const [isAdmin, setIsAdmin] = useState(
  localStorage.getItem("admin") === "true"
);

const [cart, setCart] = useState([]);

const addToCart = (item) => {
  setCart([...cart, item]);
};

const removeFromCart = (index) => {
  const updatedCart = [...cart];
  updatedCart.splice(index, 1);
  setCart(updatedCart);
};

  return (
    <>
      <Navbar />
      <Hero />
      <About /> 
      <Menu addToCart={addToCart} />
<Checkout cart={cart} />
<Cart
  cart={cart}
  removeFromCart={removeFromCart}
/>
      <Gallery />
      <ReservationForm />
      <Contact />
      <Footer />

      <hr />

      {!isAdmin ? (
        <AdminLogin onLogin={setIsAdmin} />
      ) : (
        <AdminDashboard />
      )}
    </>
  );
}

export default App;