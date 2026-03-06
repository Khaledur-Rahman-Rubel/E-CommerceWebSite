import { useState } from "react";
import { NavLink } from "react-router-dom"; // use NavLink instead of Link
import ComingSoon from "./assets/icons/commingSoon.svg";
import Contact from "./assets/icons/contact.svg";
import HomeSvg from "./assets/icons/HomeSvg";
import NewRelease from "./assets/icons/newRelease.svg";

const Sidebar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative">
      {/* Hamburger button for small screens */}
      <button
        className="lg:hidden p-1 border rounded text-sm bg-primary text-black"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰ Menu
      </button>

      {/* Navigation list */}
      <ul
        className={`flex flex-wrap items-center gap-4 ${
          menuOpen ? "block" : "hidden"
        } lg:flex`}
      >
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center space-x-2 px-3 py-1 rounded-lg ${
                isActive ? "bg-primary text-black" : "hover:bg-gray-200"
              }`
            }
          >
            <HomeSvg /> <span>Home</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/products"
            className={({ isActive }) =>
              `flex items-center space-x-2 px-3 py-2 rounded-lg ${
                isActive ? "bg-primary text-black" : "hover:bg-gray-200"
              }`
            }
          >
            <img src={ComingSoon} width="20" height="20" alt="ComingSoon" />
            <span>Products</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/new-products"
            className={({ isActive }) =>
              `flex items-center space-x-2 px-3 py-2 rounded-lg ${
                isActive ? "bg-primary text-black" : "hover:bg-gray-200"
              }`
            }
          >
            <img src={NewRelease} width="20" height="20" alt="NewRelease" />
            <span>New Product</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `flex items-center space-x-2 px-3 py-2 rounded-lg ${
                isActive ? "bg-primary text-black" : "hover:bg-gray-200"
              }`
            }
          >
            <img src={Contact} width="20" height="20" alt="Contact Us" />
            <span>Contact Us</span>
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
