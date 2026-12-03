import { Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import CafeDetails from "./pages/CafeDetails";
import Favorites from "./pages/Favorites";
import Manage from "./pages/Manage";
import AddCafe from "./pages/AddCafe";
import EditCafe from "./pages/EditCafe";
import { ToastContainer } from "react-toastify";
import { Slide } from "react-toastify";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/cafedetails/:id" element={<CafeDetails />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/manage" element={<Manage />} />
        <Route path="/add-cafe" element={<AddCafe />} />
        <Route path="/edit-cafe/:id" element={<EditCafe />} />
      </Routes>
      <Footer />
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Slide}
      />
    </>
  );
}

export default App;
