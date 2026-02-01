import { Heart, Facebook, Instagram, Phone, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-teal-400 mb-3">Sri Care Clinic</h3>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Quality Healthcare You Can Trust. Providing comprehensive medical and dental care services to our community with compassion and excellence.
            </p>
            <div className="flex gap-4 mt-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-pink-600 rounded-full flex items-center justify-center transition"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-400 hover:text-teal-400 transition">Home</a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-teal-400 transition">About Us</a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-teal-400 transition">Services</a>
              </li>
              <li>
                <a href="#doctor" className="text-gray-400 hover:text-teal-400 transition">Our Doctor</a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-teal-400 transition">Contact</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone size={18} className="text-teal-400 mt-1 flex-shrink-0" />
                <a href="tel:9876543210" className="text-gray-400 hover:text-teal-400 transition">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={18} className="text-teal-400 mt-1 flex-shrink-0" />
                <span className="text-gray-400">
                  Main Road, Tirunelveli<br />Tamil Nadu
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Clock size={18} className="text-teal-400 mt-1 flex-shrink-0" />
                <span className="text-gray-400">
                  Mon-Sat<br />9AM-1PM, 5PM-9PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 flex items-center justify-center gap-2 flex-wrap">
            <span>&copy; 2026 Sri Care Clinic. All rights reserved.</span>
            <span className="hidden sm:inline">|</span>
            <span className="flex items-center gap-1">
              Made with <Heart size={16} className="text-red-500" /> for better healthcare
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
