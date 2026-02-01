import { Heart, Award, Users, Clock } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Sri Care Clinic</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            At Sri Care Clinic, we combine years of medical expertise with compassionate care to provide exceptional healthcare services. Our state-of-the-art facility and experienced medical professionals ensure that you receive the highest quality treatment in a comfortable environment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          <div className="text-center p-6 bg-teal-50 rounded-xl hover:shadow-lg transition">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-600 text-white rounded-full mb-4">
              <Heart size={32} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Compassionate Care</h3>
            <p className="text-gray-600">Patient-centered approach with personalized attention</p>
          </div>

          <div className="text-center p-6 bg-blue-50 rounded-xl hover:shadow-lg transition">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full mb-4">
              <Award size={32} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Doctors</h3>
            <p className="text-gray-600">Qualified and experienced medical professionals</p>
          </div>

          <div className="text-center p-6 bg-teal-50 rounded-xl hover:shadow-lg transition">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-600 text-white rounded-full mb-4">
              <Users size={32} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Trusted by Thousands</h3>
            <p className="text-gray-600">Serving our community with excellence</p>
          </div>

          <div className="text-center p-6 bg-blue-50 rounded-xl hover:shadow-lg transition">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full mb-4">
              <Clock size={32} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Convenient Hours</h3>
            <p className="text-gray-600">Extended hours to fit your schedule</p>
          </div>
        </div>
      </div>
    </section>
  );
}
