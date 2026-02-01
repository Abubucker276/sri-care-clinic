import { Phone, MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="pt-20 bg-gradient-to-br from-teal-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              Your Trusted Healthcare Partner
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Experience compassionate care and modern medical excellence at Sri Care Clinic. We're dedicated to your health and well-being.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:9876543210"
                className="flex items-center justify-center gap-2 bg-teal-600 text-white px-8 py-4 rounded-full hover:bg-teal-700 transition shadow-lg text-lg font-semibold"
              >
                <Phone size={22} />
                Call Now
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-green-500 text-white px-8 py-4 rounded-full hover:bg-green-600 transition shadow-lg text-lg font-semibold"
              >
                <MessageCircle size={22} />
                WhatsApp
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-teal-400 to-blue-500 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/305568/pexels-photo-305568.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Modern clinic interior with happy family"
                className="w-full h-96 object-cover opacity-90"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl">
              <p className="text-3xl font-bold text-teal-600">15+</p>
              <p className="text-gray-600">Years Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
