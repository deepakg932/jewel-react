import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Apple, Smartphone } from "lucide-react";
import { apiService } from "../../services/api";
import {
  FaFacebook,
  FaInstagram,
  FaPinterest,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  const [quickLinks, setQuickLinks] = useState([]);
  const [customerLinks, setCustomerLinks] = useState([]);
  const [socialLinks, setSocialLinks] = useState([]);
  const [contactInfo, setContactInfo] = useState({});
  const [logoText, setLogoText] = useState("JewelReact");
  const [companyDescription, setCompanyDescription] = useState(
    "Crafting timeless elegance since 1998. Each piece tells a unique story of love and heritage.",
  );
  const [copyrightText, setCopyrightText] = useState(
    "All rights reserved. Crafted with passion for timeless elegance.",
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFooterData = async () => {
      try {
        setIsLoading(true);

        // Fetch footer menus from API
        const footerMenus = await apiService.getFooterMenus();

        const allFooterLinks = (footerMenus || [])
          .filter((menu) => menu.location === "footer" && menu.is_active === 1)
          .map((menu) => ({
            id: menu.id,
            label: menu.label || menu.name || "Link",
            url: getMenuUrl(menu),
            target: menu.target || "_self",
          }));

        // Split links into two columns (you can customize this logic)
        const midPoint = Math.ceil(allFooterLinks.length / 2);
        setQuickLinks(allFooterLinks.slice(0, midPoint));
        setCustomerLinks(allFooterLinks.slice(midPoint));

        // Fetch social links
        const socials = await apiService.getActiveSocialLinks();
        setSocialLinks(socials);
      } catch (error) {
        console.error("Failed to fetch footer data:", error);
        // Fallback data if API fails
        setQuickLinks([
          { id: 1, label: "About Us", url: "/about" },
          { id: 2, label: "Contact Us", url: "/contact" },
          { id: 3, label: "Size Guide", url: "/size-guide" },
          { id: 4, label: "Care Guide", url: "/care-guide" },
          { id: 5, label: "My Account", url: "/account" },
        ]);
        setCustomerLinks([
          { id: 6, label: "FAQs", url: "/faqs" },
          { id: 7, label: "Privacy Policy", url: "/privacy-policy" },
          { id: 8, label: "Terms & Conditions", url: "/terms" },
          { id: 9, label: "Warranty Policy", url: "/warranty" },
          { id: 10, label: "Track Order", url: "/track-order" },
        ]);
        setContactInfo({
          phone: "+1 234 567 8900",
          email: "hello@jewelreact.com",
          address: "5th Avenue, New York, NY 10001",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchFooterData();
  }, []);

  // Helper function to get menu URL
  const getMenuUrl = (menu) => {
    let url = menu.url || menu.link;

    if (!url && menu.name) {
      const menuName = menu.name.toLowerCase();
      if (menuName === "home") {
        url = "/";
      } else {
        url = `/${menuName.replace(/ /g, "-").replace(/[^a-z0-9-]/g, "")}`;
      }
    }

    return url || "/";
  };

  // Get icon component based on platform name
  const getSocialIcon = (platform) => {
    const platformLower = platform.toLowerCase();
    switch (platformLower) {
      case "facebook":
        return <FaFacebook className="w-4 h-4" />;
      case "pinterest":
        return <FaPinterest className="w-4 h-4" />;
      case "instagram":
        return <FaInstagram className="w-4 h-4" />;
      case "twitter":
      case "x":
        return <FaTwitter className="w-4 h-4" />;
      case "youtube":
        return <FaYoutube className="w-4 h-4" />;
      default:
        return null;
    }
  };

  // Render social links
  const renderSocialLinks = () => {
    if (socialLinks.length === 0) return null;

    return (
      <div className="flex gap-3">
        {socialLinks.map((social) => (
          <a
            key={social.id}
            href={social.url || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/10 p-2 rounded-full hover:bg-accent transition-colors"
            aria-label={social.platform}
          >
            {getSocialIcon(social.platform || "")}
          </a>
        ))}
      </div>
    );
  };

  // Render footer links list
  const renderLinksList = (links) => {
    if (links.length === 0) return null;

    return (
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.id}>
            {link.url.startsWith("http") ? (
              <a
                href={link.url}
                target={link.target}
                rel="noopener noreferrer"
                className="text-white/80 hover:text-accent transition"
              >
                {link.label}
              </a>
            ) : (
              <Link
                to={link.url}
                className="text-white/80 hover:text-accent transition"
              >
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    );
  };

  // Show loading state
  if (isLoading) {
    return (
      <footer className="bg-primary text-white pt-12 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i}>
                <div className="h-6 w-24 bg-white/20 rounded animate-pulse mb-4"></div>
                <div className="space-y-2">
                  <div className="h-4 w-full bg-white/20 rounded animate-pulse"></div>
                  <div className="h-4 w-3/4 bg-white/20 rounded animate-pulse"></div>
                  <div className="h-4 w-1/2 bg-white/20 rounded animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-primary text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">{logoText}</h3>
            <p className="text-white/80 text-sm mb-4">{companyDescription}</p>
            {renderSocialLinks()}
          </div>

          {/* Quick Links */}
          {quickLinks.length > 0 && (
            <div>
              <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
              {renderLinksList(quickLinks)}
            </div>
          )}

          {/* Customer Service */}
          {customerLinks.length > 0 && (
            <div>
              <h4 className="font-semibold text-lg mb-4">Customer Service</h4>
              {renderLinksList(customerLinks)}
            </div>
          )}

          {/* Contact & App */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Get In Touch</h4>
            <ul className="space-y-2 mb-4">
              {contactInfo.phone && (
                <li className="flex items-center gap-2 text-white/80">
                  <Phone className="w-4 h-4" /> {contactInfo.phone}
                </li>
              )}
              {contactInfo.email && (
                <li className="flex items-center gap-2 text-white/80">
                  <Mail className="w-4 h-4" /> {contactInfo.email}
                </li>
              )}
              {contactInfo.address && (
                <li className="flex items-center gap-2 text-white/80">
                  <MapPin className="w-4 h-4" /> {contactInfo.address}
                </li>
              )}
            </ul>

            {/* App Store Links - You can make these dynamic from settings */}
            <div className="flex gap-3">
              <a
                href="#"
                className="bg-white/10 px-3 py-2 rounded-lg flex items-center gap-2 hover:bg-accent transition"
                aria-label="Download from App Store"
              >
                <Apple className="w-4 h-4" /> App Store
              </a>
              <a
                href="#"
                className="bg-white/10 px-3 py-2 rounded-lg flex items-center gap-2 hover:bg-accent transition"
                aria-label="Download from Google Play"
              >
                <Smartphone className="w-4 h-4" /> Google Play
              </a>
            </div>
          </div>
        </div>

        {/* Payment & Copyright */}
        <div className="border-t border-white/20 pt-6 text-center">
          {/* Payment Methods - You can make these dynamic from settings */}
          <div className="flex justify-center gap-3 mb-4">
            <img
              src="https://cdn-icons-png.flaticon.com/512/196/196578.png"
              alt="Visa"
              className="h-6 bg-white rounded p-1"
            />
            <img
              src="https://cdn-icons-png.flaticon.com/512/196/196561.png"
              alt="Mastercard"
              className="h-6 bg-white rounded p-1"
            />
            <img
              src="https://cdn-icons-png.flaticon.com/512/196/196566.png"
              alt="PayPal"
              className="h-6 bg-white rounded p-1"
            />
            <img
              src="https://cdn-icons-png.flaticon.com/512/196/196539.png"
              alt="Amex"
              className="h-6 bg-white rounded p-1"
            />
          </div>
          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} {logoText}. {copyrightText}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
