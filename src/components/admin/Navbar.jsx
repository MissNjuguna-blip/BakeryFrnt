import React, { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { Logout } = useContext(AuthContext);

  const [menuOpen, setMenuOpen] = useState(false);

  // ==============================
  // NAV LINK STYLE
  // ==============================
  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg transition font-medium flex items-center ${
      isActive
        ? "bg-amber-100 text-amber-700 shadow"
        : "text-white hover:bg-amber-50 hover:text-amber-700"
    }`;

  // ==============================
  // CLOSE MOBILE MENU
  // ==============================
  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className=" relative rounded-xl backdrop-blur-md shadow-sm py-3 z-50">
        <div className="flex">
            <div className="nav relative rounded-xl backdrop-blur-md shadow-sm py-3 z-50">

      {/* =====================================================
          MAIN NAVBAR
      ===================================================== */}
      <div className="w-full flex items-center justify-between px-3">

        {/* =====================================================
            LEFT SECTION
            LOGO + NAME + HAMBURGER
        ===================================================== */}
        <div className="flex items-center min-w-0">

          {/* LOGO */}
          <img
            src="/favicon.jpg"
            alt="Sweet Bakery Logo"
            className="h-10 w-10 rounded-full flex-shrink-0"
          />

          {/* BAKERY NAME */}
          <span className="text-xl sm:text-2xl font-bold text-white italic nav-span ml-2 whitespace-nowrap">
            Sweet Bakery
          </span>

          
        </div>


        {/* =====================================================
            DESKTOP NAVIGATION
        ===================================================== */}
        <div className="hidden md:flex items-center gap-2">

          {/* HOME */}
          <NavLink
            to="/admin-dashboard"
            className={linkClass}
          >
            <i className="bi bi-house-door-fill text-xl mr-2"></i>
            <p className="text-white">Home</p>
          </NavLink>


          {/* CREATE DELIVERER */}
          <NavLink
            to="/admin-dashboard/create-deliverer"
            className={linkClass}
          >
            <i className="bi bi-person-fill-add text-xl mr-2"></i>
            <p className="text-white">Create Deliverer</p>
          </NavLink>


          {/* CREATE PRODUCT */}
          <NavLink
            to="/admin-dashboard/create-product"
            className={linkClass}
          >
            <i className="bi bi-bag-check-fill  text-xl mr-2"></i>
            <p className="test-white">Create Product</p>
          </NavLink>


          {/* VIEW ORDERS */}
          <NavLink
            to="/admin-dashboard/view-orders"
            className={linkClass}
          >
            <i className="bi bi-clipboard-check-fill  text-xl mr-2"></i>
            <p className="text-white">View Orders</p>
          </NavLink>


          {/* VIEW PAYMENTS */}
          <NavLink
            to="/admin-dashboard/view-payments"
            className={linkClass}
          >
            <i className="bi bi-cash-coin  text-xl mr-2"></i>
            <p className="text-ehite">View Payments</p>
          </NavLink>


          {/* ASSIGN ORDERS */}
          <NavLink
            to="/admin-dashboard/assign-order"
            className={linkClass}
          >
            <i className="bi bi-box-arrow-right text-xl mr-2"></i>
            <p className="text-white">Assign Orders</p>
          </NavLink>


          {/* PAY DELIVERER */}
          <NavLink
            to="/admin-dashboard/pay-deliverer"
            className={linkClass}
          >
            <i className="bi bi-cash-stack text-xl mr-2"></i>
            <p className="text-white">Pay Deliverer</p>
          </NavLink>

        </div>


        {/* =====================================================
            RIGHT SECTION
            LOGOUT
        ===================================================== */}
        <div className="flex items-center ml-2">

          <button
            type="button"
            onClick={Logout}
            className="
              bg-amber-600
              hover:bg-amber-700
              text-white
              px-3
              sm:px-4
              py-2
              rounded-lg
              transition
              whitespace-nowrap
            "
          >
            Logout
          </button>

        </div>
        </div>

      </div>
      {/* =================================================
              HAMBURGER - MOBILE ONLY
          ================================================= */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="
              md:hidden
              ml-3
              flex
              items-center
              justify-center
              text-white
              text-xl
              w-9
              h-9
              bg-amber-800
              hover:bg-amber-700
              rounded-lg
              active:scale-95
              transition
            "
            aria-label="Toggle navigation menu"
          >
            <i
              className={`bi ${
                menuOpen ? "bi-x-lg" : "bi-list"
              }`}
            ></i>
          </button>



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

            {/* HOME */}
            <NavLink
              to="/admin-dashboard"
              className={linkClass}
              onClick={closeMenu}
            >
              <i className="bi bi-house-door-fill mr-3"></i>
              Home
            </NavLink>


            {/* CREATE DELIVERER */}
            <NavLink
              to="/admin-dashboard/create-deliverer"
              className={linkClass}
              onClick={closeMenu}
            >
              <i className="bi bi-person-fill-add mr-3"></i>
              Create Deliverer
            </NavLink>


            {/* CREATE PRODUCT */}
            <NavLink
              to="/admin-dashboard/create-product"
              className={linkClass}
              onClick={closeMenu}
            >
              <i className="bi bi-bag-check-fill mr-3"></i>
              Create Product
            </NavLink>


            {/* VIEW ORDERS */}
            <NavLink
              to="/admin-dashboard/view-orders"
              className={linkClass}
              onClick={closeMenu}
            >
              <i className="bi bi-clipboard-check-fill mr-3"></i>
              View Orders
            </NavLink>


            {/* VIEW PAYMENTS */}
            <NavLink
              to="/admin-dashboard/view-payments"
              className={linkClass}
              onClick={closeMenu}
            >
              <i className="bi bi-cash-coin mr-3"></i>
              View Payments
            </NavLink>


            {/* ASSIGN ORDERS */}
            <NavLink
              to="/admin-dashboard/assign-order"
              className={linkClass}
              onClick={closeMenu}
            >
              <i className="bi bi-box-arrow-right mr-3"></i>
              Assign Orders
            </NavLink>


            {/* PAY DELIVERER */}
            <NavLink
              to="/admin-dashboard/pay-deliverer"
              className={linkClass}
              onClick={closeMenu}
            >
              <i className="bi bi-cash-stack mr-3"></i>
              Pay Deliverer
            </NavLink>

          </div>

        </div>
      )}
      </div>

    </nav>
  );
};

export default Navbar;