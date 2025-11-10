import { Button } from "@/components/ui/button";
import { Truck, Menu } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full backdrop-blur-lg border-b shadow-lg z-50 transition-all duration-300 ${
      scrolled 
        ? "bg-white text-[hsl(var(--dark-bg))] border-border" 
        : "bg-[hsl(var(--dark-bg))] text-white border-primary/20"
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <Truck className="text-primary w-8 h-8 group-hover:scale-110 transition-transform" />
            <span className="text-2xl font-bold">
              Transport<span className="text-primary">Logistic</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className={`hover:text-primary transition-colors font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full`}>Home</Link>
            <Link to="/about" className={`hover:text-primary transition-colors font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full`}>About</Link>
            <Link to="/services" className={`hover:text-primary transition-colors font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full`}>Services</Link>
            <Link to="/projects" className={`hover:text-primary transition-colors font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full`}>Projects</Link>
            <Link to="/blog" className={`hover:text-primary transition-colors font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full`}>Blog</Link>
            <Link to="/contact" className={`hover:text-primary transition-colors font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full`}>Contact</Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex gap-3">
            <Link to="/contact">
              <Button className="bg-primary hover:bg-primary/90 text-white font-semibold shadow-md hover:shadow-lg transition-all">
                Get a Quote
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-6">
            <div className="flex flex-col gap-4">
              <Link to="/" className="hover:text-primary transition-colors font-medium">Home</Link>
              <Link to="/about" className="hover:text-primary transition-colors font-medium">About</Link>
              <Link to="/services" className="hover:text-primary transition-colors font-medium">Services</Link>
              <Link to="/projects" className="hover:text-primary transition-colors font-medium">Projects</Link>
              <Link to="/blog" className="hover:text-primary transition-colors font-medium">Blog</Link>
              <Link to="/contact" className="hover:text-primary transition-colors font-medium">Contact</Link>
              <Link to="/contact">
                <Button className="bg-primary hover:bg-primary/90 text-white font-semibold w-full">
                  Get a Quote
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
