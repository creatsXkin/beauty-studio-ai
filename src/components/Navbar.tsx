import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "../lib/utils";
import { Button } from "./ui/Button";

const ROUTES = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex flex-col items-start z-50">
            <span className="font-serif text-2xl md:text-3xl font-semibold tracking-wide text-rose-gold">
              Glamour Heights
            </span>
            <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-charcoal/70">
              Beauty Salon
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {ROUTES.map((route) => (
              <Link
                key={route.path}
                to={route.path}
                className={cn(
                  "text-sm font-medium tracking-wide transition-colors hover:text-rose-gold relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-[1px] after:bottom-0 after:left-0 after:bg-rose-gold after:origin-bottom-right after:transition-transform hover:after:scale-x-100 hover:after:origin-bottom-left",
                  location.pathname === route.path ? "text-rose-gold after:scale-x-100" : "text-charcoal"
                )}
              >
                {route.name}
              </Link>
            ))}
            <Link to="/book">
              <Button variant="primary" size="sm">Book Appointment</Button>
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden z-50 text-charcoal hover:text-rose-gold transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-white z-40 transition-transform duration-500 ease-in-out flex flex-col items-center justify-center space-y-8 md:hidden",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {ROUTES.map((route) => (
          <Link
            key={route.path}
            to={route.path}
            className={cn(
              "text-2xl font-serif tracking-wider",
              location.pathname === route.path ? "text-rose-gold" : "text-charcoal"
            )}
          >
            {route.name}
          </Link>
        ))}
        <Link to="/book" className="pt-8">
          <Button variant="primary" size="lg">Book Appointment</Button>
        </Link>
      </div>
    </header>
  );
}
