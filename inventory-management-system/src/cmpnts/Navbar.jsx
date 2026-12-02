
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import {
  Bell,
  ShoppingCart,
  Truck,
  UserRound,
  Settings,
  LogOut,
  User,
  CheckCheck,
  X,
  Search
} from "lucide-react";

import products from "../Data/products.jsx";
import "../App.css";

function Navbar() {
  const navigate = useNavigate();

  const [activeMenu, setActiveMenu] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New order received",
      message: "Order #ORD-1024 has been placed.",
      time: "5 minutes ago",
      unread: true,
    },
    {
      id: 2,
      title: "Shipment dispatched",
      message: "Shipment #SHP-204 is on its way.",
      time: "20 minutes ago",
      unread: true,
    },
    {
      id: 3,
      title: "Low inventory alert",
      message: "Product stock is running low.",
      time: "1 hour ago",
      unread: false,
    },
  ]);

  const navbarRef = useRef(null);

  const unreadCount = notifications.filter(
    (item) => item.unread
  ).length;

  // PRODUCT SEARCH
  const filteredProducts = products.filter((product) => {
    const term = searchTerm.toLowerCase().trim();

    return (
      product.name.toLowerCase().includes(term) ||
      product.id.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term)
    );
  });

  // SELECT PRODUCT
  const selectProduct = (product) => {
    setSearchTerm(product.name);
    setShowSearchResults(false);
    setActiveMenu(null);

    navigate("/products", {
      state: { search: product.name },
    });
  };

  // CLOSE DROPDOWNS WHEN CLICKING OUTSIDE
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        setActiveMenu(null);
        setShowSearchResults(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setActiveMenu(null);
        setShowSearchResults(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // TOGGLE MENU
  const toggleMenu = (menu) => {
    setActiveMenu((current) =>
      current === menu ? null : menu
    );
  };

  // NAVIGATION
  const goToPage = (path) => {
    setActiveMenu(null);
    setShowSearchResults(false);
    navigate(path);
  };

  // MARK ALL NOTIFICATIONS AS READ
  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((item) => ({
        ...item,
        unread: false,
      }))
    );
  };

  // MARK INDIVIDUAL NOTIFICATION AS READ
  const markAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, unread: false }
          : item
      )
    );
  };

  // LOGOUT
  const handleLogout = () => {
    setActiveMenu(null);
    navigate("/login");
  };

  return (
    <div className="navbar" ref={navbarRef}>

      {/* BRAND / TITLE */}
      <div className="navbar-brand">
        <h2>Inventory Management System</h2>

        <p>
          Inventory & Supply Chain Dashboard
        </p>
      </div>

      {/* PRODUCT SEARCH BAR */}
      <div className="navbar-search">

        <Search size={19} />

        <input
          type="text"
          placeholder="Search Products..."
          aria-label="Search products"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setShowSearchResults(true);
          }}
          onFocus={() => setShowSearchResults(true)}
        />

        {searchTerm && (
          <button
            type="button"
            onClick={() => {
              setSearchTerm("");
              setShowSearchResults(false);
            }}
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}

        {showSearchResults && searchTerm.trim() && (
          <div className="product-search-results">

            {filteredProducts.length > 0 ? (

              filteredProducts.map((product) => (
                <button
                  type="button"
                  className="product-search-result"
                  key={product.id}
                  onClick={() => selectProduct(product)}
                >
                  <div>
                    <strong>{product.name}</strong>

                    <small>
                      {product.id} · {product.category}
                    </small>
                  </div>

                  <span>
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>
                </button>
              ))

            ) : (

              <div className="no-search-results">
                No products found
              </div>

            )}

          </div>
        )}

      </div>

      {/* NAVBAR ACTIONS */}
      <div className="navbar-actions">

        {/* NOTIFICATIONS */}
        <div className="navbar-item">

          <button
            className="navbar-icon-btn"
            onClick={() => toggleMenu("notifications")}
            aria-label={`Notifications, ${unreadCount} unread`}
            aria-expanded={activeMenu === "notifications"}
          >
            <Bell size={20} />

            {unreadCount > 0 && (
              <span className="notification-badge">
                {unreadCount}
              </span>
            )}
          </button>

          {activeMenu === "notifications" && (
            <div className="navbar-dropdown notification-dropdown">

              <div className="dropdown-heading">
                <div>
                  <h3>Notifications</h3>
                  <p>{unreadCount} unread messages</p>
                </div>

                <button
                  className="close-dropdown"
                  onClick={() => setActiveMenu(null)}
                  aria-label="Close notifications"
                >
                  <X size={18} />
                </button>
              </div>

              <button
                className="mark-read-btn"
                onClick={markAllAsRead}
                disabled={unreadCount === 0}
              >
                <CheckCheck size={15} />
                Mark all as read
              </button>

              <div className="notification-list">

                {notifications.map((item) => (
                  <button
                    className={`notification-item ${
                      item.unread ? "unread" : ""
                    }`}
                    key={item.id}
                    onClick={() => markAsRead(item.id)}
                  >
                    <span className="notification-indicator" />

                    <span className="notification-content">
                      <strong>{item.title}</strong>
                      <span>{item.message}</span>
                      <small>{item.time}</small>
                    </span>
                  </button>
                ))}

              </div>

              <button
                className="dropdown-footer"
                onClick={() => goToPage("/notifications")}
              >
                View all notifications
              </button>

            </div>
          )}
        </div>

        {/* ORDERS */}
        <button
          className="navbar-icon-btn"
          onClick={() => goToPage("/orders")}
          title="View Orders"
          aria-label="View Orders"
        >
          <ShoppingCart size={20} />
        </button>

        {/* SHIPMENTS */}
        <button
          className="navbar-icon-btn"
          onClick={() => goToPage("/shipments")}
          title="View Shipments"
          aria-label="View Shipments"
        >
          <Truck size={20} />
        </button>

        {/* ADMIN PROFILE */}
        <div className="navbar-item">

          <button
            className="admin-profile"
            onClick={() => toggleMenu("admin")}
            aria-expanded={activeMenu === "admin"}
          >
            <span className="admin-avatar">
              <UserRound size={19} />
            </span>

            <span>Admin</span>

            <span className="profile-chevron">⌄</span>
          </button>

          {activeMenu === "admin" && (
            <div className="navbar-dropdown profile-dropdown">

              <div className="profile-header">
                <div className="profile-avatar-large">
                  <UserRound size={24} />
                </div>

                <div>
                  <strong>Administrator</strong>
                  <p>System Administrator</p>
                </div>
              </div>

              <div className="profile-menu">

                <button
                  onClick={() => goToPage("/profile")}
                >
                  <User size={17} />
                  My Profile
                </button>

                <button
                  onClick={() => goToPage("/settings")}
                >
                  <Settings size={17} />
                  Account Settings
                </button>

                <button
                  className="logout-action"
                  onClick={handleLogout}
                >
                  <LogOut size={17} />
                  Logout
                </button>

              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Navbar;
