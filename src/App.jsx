import { useReducer, useState } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { MovieContext, ThemeContext } from "./context";
import Footer from "./Footer";
import Header from "./Header";
import ContactUs from "./movie/menu/ContactUs";
import HomePage from "./movie/menu/HomePage";
import NewProducts from "./movie/menu/NewProducts";
import MovieList from "./movie/MovieList";
import { cartReducer, initialState } from "./reducer/CartReducer";

const App = () => {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
      <MovieContext.Provider value={{ state, dispatch }}>
        <div className={`w-full min-h-screen ${darkMode ? "dark" : ""}`}>
          <Router>
            <Header />
            <main>
              <Routes>
                <Route
                  path="/"
                  element={
                    <>
                      <HomePage />
                      <NewProducts />
                      <ContactUs />
                    </>
                  }
                />
                <Route path="/products" element={<MovieList />} />
                <Route path="/new-products" element={<NewProducts />} />
                <Route path="/contact" element={<ContactUs />} />
              </Routes>
            </main>

            <Footer />
            <ToastContainer />
          </Router>
        </div>
      </MovieContext.Provider>
    </ThemeContext.Provider>
  );
};

export default App;
