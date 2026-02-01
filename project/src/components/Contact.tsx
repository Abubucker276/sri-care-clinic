import { Phone, MessageCircle, MapPin, Clock, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-teal-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Contact Us</h2>
          <p className="text-lg text-gray-600">Get in touch with us for appointments and inquiries</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-teal-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Phone</h3>
                  <a href="tel:9876543210" className="text-teal-600 hover:text-teal-700 text-lg font-medium">
                    +91 98765 43210
                  </a>
                  <p className="text-gray-600 text-sm mt-1">Call us for appointments</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">WhatsApp</h3>
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600 hover:text-green-700 text-lg font-medium"
                  >
                    +91 98765 43210
                  </a>
                  <p className="text-gray-600 text-sm mt-1">Message us on WhatsApp</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Clinic Timings</h3>
                  <div className="space-y-1">
                    <p className="text-gray-700 font-medium">Monday - Saturday</p>
                    <p className="text-teal-600 font-semibold">9:00 AM - 1:00 PM</p>
                    <p className="text-teal-600 font-semibold">5:00 PM - 9:00 PM</p>
                    <p className="text-red-600 font-medium mt-2">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-teal-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Location</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Main Road, Tirunelveli<br />
                    Tamil Nadu, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-md overflow-hidden h-[600px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126254.89469573693!2d77.64661447910157!3d8.730906599999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0410d4aaf0d7e5%3A0xfc7aeb5c61900852!2sTirunelveli%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1709023900000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sri Care Clinic Location"
            />
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <a
              href="tel:9876543210"
              className="flex items-center justify-center gap-2 bg-teal-600 text-white px-10 py-4 rounded-full hover:bg-teal-700 transition shadow-lg text-lg font-semibold"
            >
              <Phone size={22} />
              Call Now
            </a>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-500 text-white px-10 py-4 rounded-full hover:bg-green-600 transition shadow-lg text-lg font-semibold"
            >
              <MessageCircle size={22} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
