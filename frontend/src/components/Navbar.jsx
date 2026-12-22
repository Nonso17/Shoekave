import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import ShoeLogo from "./ShoeLogo";

function Navbar({
  cart = [],
  user,
  brands = ["All"],
  filterBrand,
  setFilterBrand,
  categories = ["All", "Sneakers", "Boots", "Beanies", "Socks"],
  filterCategory = "All",
  setFilterCategory,
  searchQuery = "",
  setSearchQuery,
  handleLogout,
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const searchInputRef = useRef(null);

  const totalCartItems = cart.reduce(
    (sum, item) => sum + Number(item.quantity || 1),
    0
  );

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
  }, [location.pathname]);

  // Focus search input when opened
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [isSearchOpen]);

  // Close on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        setIsDropdownOpen(false);
        setIsSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleBrandSelect = (brand) => {
    setFilterBrand(brand);
    navigate("/");
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);

    setTimeout(() => {
      document.getElementById("collection")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 100);
  };

  const handleCategorySelect = (category) => {
    if (setFilterCategory) setFilterCategory(category);
    navigate("/");
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);

    setTimeout(() => {
      document.getElementById("collection")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 100);
  };

  const handleHomeClick = () => {
    setFilterBrand("All");
    if (setFilterCategory) setFilterCategory("All");
    if (setSearchQuery) setSearchQuery("");
    navigate("/");
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
    if (setSearchQuery) setSearchQuery(val);
    if (location.pathname !== "/") {
      navigate("/");
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (location.pathname !== "/") {
      navigate("/");
    }
    setTimeout(() => {
      document.getElementById("collection")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 80);
  };

  const toggleSearch = () => {
    setIsSearchOpen((prev) => !prev);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="navbar navbar-christmas">
      {/* Twinkling Christmas Lights Strip */}
      <div className="christmas-lights" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className={`light-bulb bulb-${i % 4}`} />
        ))}
      </div>
      <div className="container navbar-inner">
        <div
          className="navbar-logo"
          onClick={handleHomeClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && handleHomeClick()}
        >
          <span className="logo-santa-wrap">
            <svg
              className="santa-hat-svg"
              width="20"
              height="16"
              viewBox="0 0 28 22"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 17C5 9 11 3 19 3C22 3 24.5 5 25 8C23 7.5 21 8.5 20.5 10.5C19 11 16.5 14 16 17H4Z"
                fill="#dc2626"
              />
              <circle cx="25.5" cy="9" r="2.6" fill="#ffffff" />
              <rect x="2.5" y="16" width="15" height="4.2" rx="2.1" fill="#ffffff" />
            </svg>
            <ShoeLogo size={28} />
          </span>
          <span>
            Shoe<span>Kave</span>
          </span>
        </div>

        {/* Desktop Categories */}
        <nav className="navbar-center desktop-only" aria-label="Main navigation">
          <Link
            to="/"
            className={`nav-link ${location.pathname === "/" && filterBrand === "All" ? "active" : ""}`}
            onClick={() => {
              setFilterBrand("All");
              if (setSearchQuery) setSearchQuery("");
            }}
          >
            Home
          </Link>

          <div
            className="dropdown-container"
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => setIsDropdownOpen(false)}
          >
            <button
              type="button"
              className={`nav-link dropdown-btn ${filterBrand !== "All" ? "active" : ""}`}
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              aria-expanded={isDropdownOpen}
            >
              {filterBrand !== "All" ? filterBrand : "Brands"}
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                style={{
                  transform: isDropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s ease",
                }}
              >
                <path d="M6 9l6 6 6-6"></path>
              </svg>
            </button>

            {isDropdownOpen && (
              <div className="dropdown-menu">
                {brands.map((brand) => (
                  <button
                    type="button"
                    key={brand}
                    className={`dropdown-item ${
                      filterBrand === brand ? "active" : ""
                    }`}
                    onClick={() => handleBrandSelect(brand)}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Desktop Actions */}
        <div className="navbar-actions desktop-only">
          <button
            type="button"
            className={`icon-action-btn ${isSearchOpen ? "active" : ""}`}
            onClick={toggleSearch}
            aria-label="Search products"
            title="Search"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>

          {user ? (
            <>
              {user.is_staff && (
                <Link
                  to="/admin"
                  className="btn btn-accent nav-admin-btn"
                >
                  Admin
                </Link>
              )}

              <button
                type="button"
                className="user-name-btn"
                onClick={() => navigate("/profile")}
                title="View Profile"
              >
                <span className="user-avatar-dot">
                  {(user.first_name || user.email || "U")[0].toUpperCase()}
                </span>
                <span>{user.first_name || "Profile"}</span>
              </button>

              <button
                type="button"
                className="btn btn-outline nav-auth-btn"
                onClick={() => {
                  handleLogout();
                  navigate("/login");
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-outline nav-auth-btn">
              Log In
            </Link>
          )}

          <button
            type="button"
            className="cart-btn"
            onClick={() => navigate("/cart")}
            aria-label={`Cart (${totalCartItems} items)`}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>

            {totalCartItems > 0 && (
              <span className="cart-badge">{totalCartItems}</span>
            )}
          </button>
        </div>

        {/* Mobile Quick Actions: Search + Cart + Menu */}
        <div className="mobile-actions-bar mobile-only">
          <button
            type="button"
            className={`icon-action-btn ${isSearchOpen ? "active" : ""}`}
            onClick={toggleSearch}
            aria-label="Search products"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>

          <button
            type="button"
            className="cart-btn mobile-cart-btn"
            onClick={() => {
              setIsMobileMenuOpen(false);
              navigate("/cart");
            }}
            aria-label={`Cart (${totalCartItems} items)`}
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            {totalCartItems > 0 && (
              <span className="cart-badge">{totalCartItems}</span>
            )}
          </button>

          <button
            type="button"
            className="hamburger-btn"
            onClick={() => {
              setIsMobileMenuOpen((prev) => !prev);
              setIsSearchOpen(false);
            }}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M18 6L6 18M6 6l12 12"></path>
              </svg>
            ) : (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M3 12h18M3 6h18M3 18h18"></path>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      <div className={`navbar-search-drawer ${isSearchOpen ? "open" : ""}`}>
        <div className="container">
          <form className="navbar-search-form" onSubmit={handleSearchSubmit}>
            <svg
              className="search-input-icon"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              ref={searchInputRef}
              type="text"
              className="navbar-search-input"
              placeholder="Search sneakers, brands, or categories..."
              value={searchQuery}
              onChange={handleSearchChange}
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchQuery && setSearchQuery("")}
                aria-label="Clear search"
              >
                &times;
              </button>
            )}
            <button
              type="button"
              className="search-close-btn"
              onClick={() => setIsSearchOpen(false)}
            >
              Done
            </button>
          </form>
        </div>
      </div>

      {/* Mobile Menu Backdrop */}
      <div
        className={`mobile-menu-backdrop ${isMobileMenuOpen ? "open" : ""}`}
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Menu Drawer */}
      <div className={`mobile-menu ${isMobileMenuOpen ? "open" : ""}`}>
        <div className="mobile-menu-section">
          <button
            type="button"
            className={`mobile-menu-link ${location.pathname === "/" && filterBrand === "All" ? "active" : ""}`}
            onClick={handleHomeClick}
          >
            Home
          </button>

          <button
            type="button"
            className={`mobile-menu-link ${location.pathname === "/cart" ? "active" : ""}`}
            onClick={() => {
              navigate("/cart");
              setIsMobileMenuOpen(false);
            }}
          >
            Cart ({totalCartItems})
          </button>

          {user && (
            <button
              type="button"
              className={`mobile-menu-link ${location.pathname === "/profile" ? "active" : ""}`}
              onClick={() => {
                navigate("/profile");
                setIsMobileMenuOpen(false);
              }}
            >
              My Profile
            </button>
          )}

          {user?.is_staff && (
            <button
              type="button"
              className="mobile-menu-link mobile-admin-link"
              onClick={() => {
                navigate("/admin");
                setIsMobileMenuOpen(false);
              }}
            >
              Admin Dashboard
            </button>
          )}
        </div>

        <div className="mobile-categories">
          <h3>Categories</h3>
          <div className="mobile-brand-pills">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={`mobile-brand-pill ${
                  filterCategory === category ? "active" : ""
                }`}
                onClick={() => handleCategorySelect(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mobile-categories">
          <h3>Shop by Brand</h3>
          <div className="mobile-brand-pills">
            {brands.map((brand) => (
              <button
                type="button"
                key={brand}
                className={`mobile-brand-pill ${
                  filterBrand === brand ? "active" : ""
                }`}
                onClick={() => handleBrandSelect(brand)}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>

        <div className="mobile-menu-footer">
          {user ? (
            <button
              type="button"
              className="btn btn-outline mobile-auth-btn"
              onClick={() => {
                handleLogout();
                setIsMobileMenuOpen(false);
                navigate("/login");
              }}
            >
              Logout ({user.first_name || user.email})
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-accent mobile-auth-btn"
              onClick={() => {
                navigate("/login");
                setIsMobileMenuOpen(false);
              }}
            >
              Log In / Sign Up
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
