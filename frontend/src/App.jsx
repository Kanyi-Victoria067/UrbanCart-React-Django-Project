
//import { useState } from "react";
//import heroImg from "./assets/hero.png";
//import reactLogo from "./assets/react.svg";
//import viteLogo from "./assets/vite.svg";

import "./App.css";

// Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import * as reactRouterDom from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Services from "./pages/Services";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">

      {/* Modern Header */}
      <header>
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
          <div className="container">

            {/* Website Logo / Brand */}
            <reactRouterDom.Link
              className="navbar-brand fw-bold fs-3"
              to="/"
            >
              MyWebsite<span className="text-info">.</span>
            </reactRouterDom.Link>

            {/* Mobile Toggle Button */}
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#mainNavbar"
              aria-controls="mainNavbar"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            {/* Navigation Links */}
            <div
              className="collapse navbar-collapse"
              id="mainNavbar"
            >
              <ul className="navbar-nav ms-auto">

                <li className="nav-item">
                  <reactRouterDom.NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                      `nav-link px-3 ${
                        isActive ? "active text-info fw-bold" : ""
                      }`
                    }
                  >
                    Home
                  </reactRouterDom.NavLink>
                </li>

                <li className="nav-item">
                  <reactRouterDom.NavLink
                    to="/about"
                    className={({ isActive }) =>
                      `nav-link px-3 ${
                        isActive ? "active text-info fw-bold" : ""
                      }`
                    }
                  >
                    About
                  </reactRouterDom.NavLink>
                </li>

                <li className="nav-item">
                  <reactRouterDom.NavLink
                    to="/services"
                    className={({ isActive }) =>
                      `nav-link px-3 ${
                        isActive ? "active text-info fw-bold" : ""
                      }`
                    }
                  >
                    Services
                  </reactRouterDom.NavLink>
                </li>

                <li className="nav-item">
                  <reactRouterDom.NavLink
                    to="/contact"
                    className={({ isActive }) =>
                      `nav-link px-3 ${
                        isActive ? "active text-info fw-bold" : ""
                      }`
                    }
                  >
                    Contact
                  </reactRouterDom.NavLink>
                </li>

              </ul>
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content - Existing Routes Unchanged */}
      <main className="flex-grow-1">
        <reactRouterDom.Routes>
          <reactRouterDom.Route path="/" element={<Home />} />
          <reactRouterDom.Route path="/contact" element={<Contact />} />
          <reactRouterDom.Route path="/about" element={<About />} />
          <reactRouterDom.Route path="/services" element={<Services />} />
        </reactRouterDom.Routes>
      </main>

      {/* Modern Footer */}
      <footer className="bg-dark text-white pt-4 pb-3 mt-auto">
        <div className="container">

          <div className="row">

            {/* Footer Branding */}
            <div className="col-md-6 text-center text-md-start mb-3">
              <h4 className="fw-bold">
                MyWebsite<span className="text-info">.</span>
              </h4>

              <p className="text-secondary mb-0">
                Welcome to our website. Explore our services
                and discover more about us.
              </p>
            </div>

            {/* Footer Navigation */}
            <div className="col-md-6 text-center text-md-end mb-3">
              <h6 className="fw-bold text-info mb-3">
                Quick Links
              </h6>

              <div className="d-flex justify-content-center justify-content-md-end flex-wrap gap-3">

                <reactRouterDom.Link
                  to="/"
                  className="text-white text-decoration-none"
                >
                  Home
                </reactRouterDom.Link>

                <reactRouterDom.Link
                  to="/about"
                  className="text-white text-decoration-none"
                >
                  About
                </reactRouterDom.Link>

                <reactRouterDom.Link
                  to="/services"
                  className="text-white text-decoration-none"
                >
                  Services
                </reactRouterDom.Link>

                <reactRouterDom.Link
                  to="/contact"
                  className="text-white text-decoration-none"
                >
                  Contact
                </reactRouterDom.Link>

              </div>
            </div>

          </div>

          <hr className="border-secondary" />

          {/* Copyright */}
          <div className="text-center text-secondary small">
            &copy; {new Date().getFullYear()} MyWebsite.
            All Rights Reserved.
          </div>

        </div>
      </footer>

    </div>
  );
}

export default App;
