import { Link } from "react-router-dom";
import { Facebook, Instagram, MapPin, Phone, Mail, Clock } from "lucide-react";
import { BUSINESS_INFO } from "../constants";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white/90 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <span className="font-serif text-2xl font-semibold tracking-wide text-rose-gold">
                Glamour Heights
              </span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-white/50">
                Beauty Salon
              </span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs pt-4">
              {BUSINESS_INFO.tagline}. Experience premium beauty and wellness treatments tailored just for you.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href={BUSINESS_INFO.socials.instagram} target="_blank" rel="noreferrer" className="text-white/70 hover:text-rose-gold transition-colors">
                <Instagram size={20} />
              </a>
              <a href={BUSINESS_INFO.socials.facebook} target="_blank" rel="noreferrer" className="text-white/70 hover:text-rose-gold transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {["Home", "About", "Services", "Gallery", "Contact"].map((item) => (
                <li key={item}>
                  <Link to={item === "Home" ? "/" : `/${item.toLowerCase()}`} className="text-sm text-white/70 hover:text-rose-gold transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg text-white mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm text-white/70">
              <li className="flex items-start">
                <MapPin size={18} className="me-3 mt-0.5 text-rose-gold shrink-0" />
                <span className="leading-relaxed">{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="me-3 text-rose-gold shrink-0" />
                <span>{BUSINESS_INFO.phone}</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="me-3 text-rose-gold shrink-0" />
                <span>{BUSINESS_INFO.email}</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-serif text-lg text-white mb-6">Working Hours</h3>
            <ul className="space-y-4 text-sm text-white/70">
              <li className="flex items-start justify-between border-b border-white/10 pb-2">
                <span className="flex items-center"><Clock size={16} className="me-2 text-rose-gold" /> Mon - Sat</span>
                <span>{BUSINESS_INFO.workingHours.weekdays}</span>
              </li>
              <li className="flex items-start justify-between border-b border-white/10 pb-2">
                <span className="flex items-center"><Clock size={16} className="me-2 text-rose-gold" /> Sunday</span>
                <span>{BUSINESS_INFO.workingHours.sunday}</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between text-xs text-white/50">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
