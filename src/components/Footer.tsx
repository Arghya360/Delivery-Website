import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Truck, Facebook, Twitter, Instagram, Linkedin, MapPin, Mail, Phone, Globe, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[hsl(var(--dark-bg))] text-white relative overflow-hidden">
      {/* Newsletter */}
      <div className="border-b border-white/10 bg-gradient-to-br from-primary/10 to-transparent">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto text-center">
            <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-3xl font-bold mb-4">Stay Connected with Global Trade Updates</h3>
            <p className="text-gray-300 mb-8 text-lg">Get the latest logistics insights, industry news, and expert tips delivered to your inbox</p>
            <div className="flex gap-4 max-w-lg mx-auto">
              <Input 
                type="email"
                placeholder="Enter your email address" 
                className="bg-white border-none text-[hsl(var(--dark-bg))] placeholder:text-gray-500 py-6 text-lg shadow-lg focus:ring-2 focus:ring-primary"
              />
              <Button className="bg-primary hover:bg-primary/90 px-10 py-6 text-lg font-semibold hover-scale shadow-lg hover:shadow-xl transition-all whitespace-nowrap">
                Subscribe
              </Button>
            </div>
            <p className="text-sm mt-4 text-white/60">Join 10,000+ professionals in international trade</p>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-primary p-2 rounded-lg">
                <Truck className="text-white w-8 h-8" />
              </div>
              <span className="text-2xl font-bold">
                Transport<span className="text-primary">Logistic</span>
              </span>
            </div>
            <p className="text-gray-300 mb-6 text-lg leading-relaxed">
              Your trusted partner in international trade, connecting global markets and delivering excellence across continents. We bridge businesses with opportunities worldwide.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-gray-300">
                <Phone className="w-5 h-5 text-primary" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Mail className="w-5 h-5 text-primary" />
                <span>info@transport.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Globe className="w-5 h-5 text-primary" />
                <span>50+ Countries Worldwide</span>
              </div>
            </div>
            
            <div className="flex gap-3">
              <a href="#" className="w-11 h-11 rounded-lg bg-white/10 flex items-center justify-center hover:bg-primary transition-all hover-scale backdrop-blur-sm">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-11 h-11 rounded-lg bg-white/10 flex items-center justify-center hover:bg-primary transition-all hover-scale backdrop-blur-sm">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-11 h-11 rounded-lg bg-white/10 flex items-center justify-center hover:bg-primary transition-all hover-scale backdrop-blur-sm">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-11 h-11 rounded-lg bg-white/10 flex items-center justify-center hover:bg-primary transition-all hover-scale backdrop-blur-sm">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6 relative inline-block">
              Quick Links
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-primary rounded-full" />
            </h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-300 hover:text-primary transition-colors hover:translate-x-1 inline-block">About Us</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-primary transition-colors hover:translate-x-1 inline-block">Services</Link></li>
              <li><Link to="/projects" className="text-gray-300 hover:text-primary transition-colors hover:translate-x-1 inline-block">Projects</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-primary transition-colors hover:translate-x-1 inline-block">Blog</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-primary transition-colors hover:translate-x-1 inline-block">Contact Us</Link></li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="text-xl font-bold mb-6 relative inline-block">
              Our Services
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-primary rounded-full" />
            </h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-primary transition-colors hover:translate-x-1 inline-block">Export Services</a></li>
              <li><a href="#" className="text-gray-300 hover:text-primary transition-colors hover:translate-x-1 inline-block">Import Services</a></li>
              <li><a href="#" className="text-gray-300 hover:text-primary transition-colors hover:translate-x-1 inline-block">Freight Forwarding</a></li>
              <li><a href="#" className="text-gray-300 hover:text-primary transition-colors hover:translate-x-1 inline-block">Customs Clearance</a></li>
              <li><a href="#" className="text-gray-300 hover:text-primary transition-colors hover:translate-x-1 inline-block">Trade Consultation</a></li>
            </ul>
          </div>

          {/* Official Info */}
          <div>
            <h4 className="text-xl font-bold mb-6 relative inline-block">
              Get in Touch
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-primary rounded-full" />
            </h4>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span>TransportLogistic<br />123 Logistics Ave<br />Transport City, TC 12345</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span>Mon - Fri: 9:00 - 18:00<br />Sat: 10:00 - 16:00</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p className="flex items-center gap-2">
              <span className="text-primary">©</span> 2025 TransportLogistic. All rights reserved. | Connecting Global Markets
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors relative group">
                Privacy Policy
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all" />
              </a>
              <a href="#" className="hover:text-primary transition-colors relative group">
                Terms of Service
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all" />
              </a>
              <a href="#" className="hover:text-primary transition-colors relative group">
                Cookies Policy
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
