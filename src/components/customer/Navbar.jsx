import React, { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { Logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg transition font-medium flex items-center ${
      isActive
        ? "bg-amber-100 text-amber-700 shadow"
        : "text-white hover:bg-amber-50 hover:text-amber-700"
    }`;

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className=" relative rounded-xl backdrop-blur-md shadow-sm py-3 z-50">
        <div className="flex">
        <div className="nav  relative rounded-xl backdrop-blur-md shadow-sm py-3 z-50">

      {/* ================= NAVBAR ================= */}
      <div className="w-full flex items-center justify-between px-3">

        {/* ================= LEFT ================= */}
        <div className="flex items-center">

          

          {/* LOGO + NAME */}
          <div className="flex items-center">

            <img
              src="/favicon.jpg"
              alt="Sweet Bakery Logo"
              className="h-10 w-10 rounded-full"
            />

            <span className="text-xl sm:text-2xl font-bold text-white ml-2 whitespace-nowrap">
              Sweet Bakery
            </span>

          </div>
        </div>


        {/* ================= DESKTOP LINKS ================= */}
        <div className="hidden md:flex items-center gap-2">

          <NavLink
            to="/customer-dashboard"
            className={linkClass}
          >
            <i className="bi bi-house-door-fill mr-2"></i>
            Home
          </NavLink>

          <NavLink
            to="/customer-dashboard/gallery"
            className={linkClass}
          >
            <i className="bi bi-basket-fill mr-2"></i>
            Gallery
          </NavLink>

          <NavLink
            to="/customer-dashboard/cart"
            className={linkClass}
          >
            <i className="bi bi-cart-fill mr-2"></i>
            Cart
          </NavLink>

          <NavLink
            to="/customer-dashboard/order"
            className={linkClass}
          >
            <i className="bi bi-box-seam-fill mr-2"></i>
            Make Orders
          </NavLink>

          <NavLink
            to="/customer-dashboard/favorite"
            className={linkClass}
          >
            <i className="bi bi-bag-heart-fill mr-2"></i>
            Favorite
          </NavLink>

          <NavLink
            to="/customer-dashboard/see-orders"
            className={linkClass}
          >
            <i className="bi bi-binoculars-fill mr-2"></i>
            My Orders
          </NavLink>
        </div>


        {/* ================= RIGHT ================= */}
        <div className="items-center">
          {/* LOGOUT */}
          <button
            type="button"
            onClick={Logout}
            className="bg-amber-600 hover:bg-amber-700
                       text-white
                       px-3 sm:px-4
                       py-2
                       rounded-lg
                       transition
                       mr-1
                       "
          >
            Logout
          </button>
        </div>
            
      </div>

      </div>
            {/* HAMBURGER - MOBILE ONLY */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden flex items-center justify-center
                       text-white text-2xl
                       w-10 h-10
                       mr-1
                       active:scale-95
                       transition
                       bg-amber-800
                       rounded-lg
                       m-2 p-3"
            aria-label="Toggle navigation menu"
          >
            <i
              className={`bi ${
                menuOpen ? "bi-x-lg" : "bi-list"
              }`}
            ></i>
          </button>

        </div>

      {/* =====================================================
          MOBILE DROPDOWN MENU
      ===================================================== */}
      {menuOpen && (
        <div
          className="
            md:hidden
            absolute
            top-full
            left-0
            right-0
            bg-amber-800
            shadow-2xl
            rounded-b-2xl
            p-4
            border-t
            border-amber-600
          "
        >

          <div className="flex flex-col gap-2">

            <NavLink
              to="/customer-dashboard"
              className={linkClass}
              onClick={closeMenu}
            >
              <i className="bi bi-house-door-fill mr-3"></i>
              Home
            </NavLink>

            <NavLink
              to="/customer-dashboard/gallery"
              className={linkClass}
              onClick={closeMenu}
            >
              <i className="bi bi-basket-fill mr-3"></i>
              Gallery
            </NavLink>

            <NavLink
              to="/customer-dashboard/cart"
              className={linkClass}
              onClick={closeMenu}
            >
              <i className="bi bi-cart-fill mr-3"></i>
              Cart
            </NavLink>

            <NavLink
              to="/customer-dashboard/order"
              className={linkClass}
              onClick={closeMenu}
            >
              <i className="bi bi-box-seam-fill mr-3"></i>
              Make Orders
            </NavLink>

            <NavLink
              to="/customer-dashboard/favorite"
              className={linkClass}
              onClick={closeMenu}
            >
              <i className="bi bi-bag-heart-fill mr-3"></i>
              Favorite
            </NavLink>

            <NavLink
              to="/customer-dashboard/see-orders"
              className={linkClass}
              onClick={closeMenu}
            >
              <i className="bi bi-binoculars-fill mr-3"></i>
              My Orders
            </NavLink>

          </div>
        </div>
      )}

    </nav>
  );
};

export default Navbar;