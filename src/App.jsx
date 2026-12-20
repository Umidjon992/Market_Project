import { Route, Routes } from "react-router-dom";
import { ToTop } from "./ui";
import { About, Cart, Contact, Error, Footer, Header, Home, Login, ProductList, Register, ProductPage } from "./components";

const App = () => {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Error />} />
      </Routes>
      <ToTop />
      <Footer />
    </div>
  );
};

export default App;
  