import { useContext, useState } from "react";
import Moon from "./assets/icons/moon.svg";
import Sun from "./assets/icons/sun.svg";
import ShoppingCart from "./assets/shopping-cart.svg";
import { MovieContext, ThemeContext } from "./context";
import CardDetails from "./movie/CardDetails";
import Sidebar from "./Sidebar";

const Header = () => {
  const [showCard, setShowCard] = useState(false);

  const { state } = useContext(MovieContext);
  const { darkMode, setDarkMode } = useContext(ThemeContext);

  const handleCardShow = () => {
    setShowCard(true);
  };
  const handleCloseCard = () => {
    setShowCard(false);
  };
  return (
    <header>
      {showCard && <CardDetails onCloseCard={handleCloseCard} />}
      <nav className="container flex items-center justify-between py-6">
        <div className="flex-shrink-0">
          <a href="index.html">
            <span className="text-3xl p-2 px-3 font-extrabold   text-gray-600 rounded-lg">
              World wise
            </span>
          </a>
        </div>

        <div className="flex justify-center flex-grow">
          <Sidebar />
        </div>

        <ul className="flex items-center space-x-5 flex-shrink-0">
          <li>
            <a
              className="bg-primary/20 dark:bg-primary/[7%] rounded-lg backdrop-blur-[2px] p-1 inline-block"
              href="#"
              onClick={() => setDarkMode(!darkMode)}
            >
              <img
                src={darkMode ? Sun : Moon}
                width="24"
                height="24"
                alt="moon"
              />
            </a>
          </li>
          <li>
            <a
              className="bg-primary/20 dark:bg-primary/[7%] rounded-lg backdrop-blur-[2px] p-1 inline-block relative"
              href="#"
              onClick={handleCardShow}
            >
              <img src={ShoppingCart} width="24" height="24" alt="cart" />
              {state.cartData.length > 0 && (
                <span className="rounded-full absolute -top-3 left-7 bg-[#12CF6F] text-white text-center text-xs w-[20px] h-[20px] flex items-center justify-center">
                  {state.cartData.length}
                </span>
              )}
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
