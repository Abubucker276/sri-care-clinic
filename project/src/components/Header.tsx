import { Phone, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <div>
              <h1 className="text-2xl font-bold text-teal-600">Sri Care Clinic</h1>
              <p className="text-xs text-gray-600">Quality Healthcare You Can Trust</p>
            </div>
          </div>

          <nav className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-teal-600 transition">Home</button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-teal-600 transition">About</button>
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-teal-600 transition">Services</button>
            <button onClick={() => scrollToSection('doctor')} className="text-gray-700 hover:text-teal-600 transition">Doctor</button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-teal-600 transition">Contact</button>
          </nav>

          <a href="tel:9876543210" className="hidden md:flex items-center gap-2 bg-teal-600 text-white px-6 py-2 rounded-full hover:bg-teal-700 transition">
            <Phone size={18} />
            Call Now
          </a>

          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-teal-600 transition text-left">Home</button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-teal-600 transition text-left">About</button>
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-teal-600 transition text-left">Services</button>
              <button onClick={() => scrollToSection('doctor')} className="text-gray-700 hover:text-teal-600 transition text-left">Doctor</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-teal-600 transition text-left">Contact</button>
              <a href="tel:9876543210" className="flex items-center gap-2 bg-teal-600 text-white px-6 py-2 rounded-full hover:bg-teal-700 transition w-fit">
                <Phone size={18} />
                Call Now
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
