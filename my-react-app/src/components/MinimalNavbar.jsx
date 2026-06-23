import { useState, useEffect } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function MinimalNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 text-black ${
          isScrolled
            ? "bg-white/70 backdrop-blur-[20px] py-4 border-b border-border-clean/60 shadow-[0_2px_20px_-12px_rgba(0,0,0,0.05)]"
            : "bg-transparent py-6 border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex justify-between items-center">
          {/* Logo */}
          <Link
            to="/"
            className="text-xl font-bold tracking-tight text-text-primary"
          >
            NEXUS<span className="text-accent-violet">.</span>
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-black">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors underline-hover ${
                    isActive
                      ? "text-black font-semibold"
                      : "text-black hover:text-green-700"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Talk CTA Button */}
          <div className="hidden md:block">
            <Link
              to="/contact"
              className="bg-text-primary hover:bg-text-primary/95 text-white font-medium text-xs tracking-wide px-5 py-2.5 rounded-full transition-all duration-300 hover:scale-[1.02] shadow-[0_4px_12px_-5px_rgba(15,23,42,0.2)] inline-block"
            >
              Let's Talk
            </Link>
          </div>

          {/* Hamburger Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-text-primary hover:bg-border-clean/50 rounded-full transition-colors"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/10 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.div
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed top-0 left-0 w-full bg-white shadow-xl z-50 md:hidden flex flex-col p-6 pt-24 border-b border-border-clean"
            >
              <div className="flex flex-col gap-5 mb-8">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `text-base font-semibold transition-all pl-2 border-l-2 ${
                        isActive
                          ? "text-text-primary border-accent-violet"
                          : "text-text-secondary border-transparent"
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
              </div>
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="bg-text-primary text-white py-3 rounded-full text-center font-semibold text-sm shadow-md"
              >
                Let's Talk
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
