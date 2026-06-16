import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Search, ShoppingBag, Heart, User, Menu, X } from "lucide-react";
import { apiService } from "../../services/api";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [navLinks, setNavLinks] = useState([]);
  const [logoText, setLogoText] = useState("JewelReact");
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const fetchNavigationData = async () => {
      try {
        setIsLoading(true);

        // Fetch menu items from header menus API
        const headerMenus = await apiService.getHeaderMenus();

        // Filter only header menus and map them to include URLs
        const headerOnlyMenus = (headerMenus || []).filter(
          (menu) => menu.location === "header" && menu.is_active === 1,
        );

        // Generate URLs from menu names with special handling for Home
        const menusWithUrls = headerOnlyMenus.map((menu) => {
          let generatedUrl = "";
          const menuName = menu.name.toLowerCase();

          // Special handling for Home page
          if (menuName === "home") {
            generatedUrl = "/";
          } else {
            // Generate URL slug from menu name for other pages
            generatedUrl = `/${menuName.replace(/ /g, "-").replace(/[^a-z0-9-]/g, "")}`;
          }

          return {
            ...menu,
            generatedUrl,
          };
        });

        setNavLinks(menusWithUrls);

        // Try to fetch logo/site title from settings
      } catch (error) {
        console.error("Failed to fetch navigation data:", error);
        // Fallback menu if API fails
        setNavLinks([
          { id: 1, label: "Home", url: "/", is_active: 1, location: "header" },
          {
            id: 2,
            label: "About Us",
            url: "/about-us",
            is_active: 1,
            location: "header",
          },
          {
            id: 3,
            label: "Contact Us",
            url: "/contact-us",
            is_active: 1,
            location: "header",
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchNavigationData();
  }, []);

  // Load cart and wishlist counts from localStorage
  useEffect(() => {
    const loadCounts = () => {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
      setCartCount(cart.length);
      setWishlistCount(wishlist.length);
    };

    loadCounts();

    window.addEventListener("storage", loadCounts);
    window.addEventListener("cartUpdated", loadCounts);
    window.addEventListener("wishlistUpdated", loadCounts);

    return () => {
      window.removeEventListener("storage", loadCounts);
      window.removeEventListener("cartUpdated", loadCounts);
      window.removeEventListener("wishlistUpdated", loadCounts);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
      setIsMobileMenuOpen(false);
    }
  };

  const isActiveLink = (path) => {
    if (!path) return false;
    if (path === "/") {
      return location.pathname === path;
    }
    return (
      location.pathname === path || location.pathname.startsWith(path + "/")
    );
  };

  // Get menu item URL - try multiple sources
  const getMenuUrl = (link) => {
    // Priority: explicit url/link > generatedUrl > create from name
    let url = link.url || link.link || link.generatedUrl;

    if (!url && link.name) {
      const menuName = link.name.toLowerCase();
      // Special handling for Home page
      if (menuName === "home") {
        url = "/";
      } else {
        // Create slug from name
        url = `/${menuName.replace(/ /g, "-").replace(/[^a-z0-9-]/g, "")}`;
      }
    }

    if (!url || url === "") {
      console.warn(`No URL found for menu item: ${link.name || link.label}`);
      return "/";
    }

    // Ensure URL starts with / for internal links
    if (
      !url.startsWith("http") &&
      !url.startsWith("https") &&
      !url.startsWith("/")
    ) {
      return `/${url}`;
    }

    return url;
  };

  const getMenuLabel = (link) => {
    return link.label || link.name || "Link";
  };

  // Handle navigation click
  const handleNavigation = (e, url) => {
    e.preventDefault();

    // Check if it's an external link
    if (url.startsWith("http") || url.startsWith("https")) {
      window.open(url, "_blank");
      return;
    }

    // Internal navigation
    navigate(url);
    setIsMobileMenuOpen(false);
  };

  // Render navigation links
  const renderNavLinks = (isMobile = false) => {
    const linkClass = isMobile
      ? "block py-2 text-primary hover:text-accent font-medium transition-colors"
      : "text-primary hover:text-accent font-medium transition-colors";

    return (
      <>
        {navLinks.map((link) => {
          const url = getMenuUrl(link);
          const label = getMenuLabel(link);
          const isActive = isActiveLink(url);

          return (
            <a
              key={link.id}
              href={url}
              onClick={(e) => handleNavigation(e, url)}
              className={`${linkClass} ${isActive && !isMobile ? "text-accent border-b-2 border-accent" : ""}`}
              target={link.target || "_self"}
            >
              {label}
            </a>
          );
        })}
      </>
    );
  };

  // Show loading state
  if (isLoading) {
    return (
      <header className="sticky top-0 z-50 bg-white shadow-lg py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="h-8 w-32 bg-gray-200 rounded animate-pulse"></div>
            <div className="hidden md:flex gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-4 w-16 bg-gray-200 rounded animate-pulse"
                ></div>
              ))}
            </div>
            <div className="flex gap-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-5 w-5 bg-gray-200 rounded animate-pulse"
                ></div>
              ))}
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-lg py-2"
          : "bg-white/95 backdrop-blur-sm py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0">
            <h1 className="font-serif text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {logoText}
            </h1>
          </Link>

          {/* Desktop Navigation */}
          {navLinks.length > 0 && (
            <nav className="hidden md:flex items-center gap-8 mx-8">
              {renderNavLinks(false)}
            </nav>
          )}

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex items-center border border-gray-300 rounded-full overflow-hidden"
          >
            <input
              type="text"
              placeholder="Search jewelry..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="px-4 py-2 w-64 outline-none focus:ring-2 focus:ring-accent/20"
            />
            <button
              type="submit"
              className="px-3 rounded-lg py-2 bg-primary text-white hover:bg-primary/90 transition-colors"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <Link
              to="/wishlist"
              className="relative group"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5 text-primary group-hover:text-accent transition-colors" />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-primary text-xs rounded-full min-w-[16px] h-4 px-1 flex items-center justify-center font-medium">
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </span>
              )}
            </Link>

            <Link to="/cart" className="relative group" aria-label="Cart">
              <ShoppingBag className="w-5 h-5 text-primary group-hover:text-accent transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-primary text-xs rounded-full min-w-[16px] h-4 px-1 flex items-center justify-center font-medium">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            <Link to="/account" className="group" aria-label="Account">
              <User className="w-5 h-5 text-primary group-hover:text-accent transition-colors" />
            </Link>

            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6 text-primary" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 flex justify-between items-center border-b">
              <h2 className="font-serif text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {logoText}
              </h2>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-4 space-y-4 overflow-y-auto h-[calc(100vh-120px)]">
              {/* Mobile Search */}
              <form
                onSubmit={handleSearch}
                className="flex border border-gray-300 rounded-full overflow-hidden mb-4"
              >
                <input
                  type="text"
                  placeholder="Search jewelry..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-4 py-2 outline-none"
                  autoFocus
                />
                <button
                  type="submit"
                  className="px-4 bg-primary text-white hover:bg-primary/90 transition-colors"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>

              {/* Mobile Navigation Links */}
              {navLinks.length > 0 && (
                <div className="space-y-3">{renderNavLinks(true)}</div>
              )}

              {/* Mobile Additional Links */}
              <div className="pt-4 mt-4 border-t border-gray-200">
                <Link
                  to="/account"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 py-2 text-primary hover:text-accent font-medium"
                >
                  <User className="w-5 h-5" />
                  <span>My Account</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
