import { GraduationCap, Award, Calendar } from 'lucide-react';

export default function Doctor() {
  return (
    <section id="doctor" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Doctor</h2>
          <p className="text-lg text-gray-600">Expert medical care from qualified professionals</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-3xl overflow-hidden shadow-xl">
            <div className="grid md:grid-cols-5 gap-8 p-8 md:p-12">
              <div className="md:col-span-2 flex items-center justify-center">
                <div className="relative">
                  <div className="w-48 h-48 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full flex items-center justify-center shadow-2xl">
                    <img
                      src="https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=800"
                      alt="Dr. Ramesh Kumar"
                      className="w-44 h-44 rounded-full object-cover border-4 border-white"
                    />
                  </div>
                </div>
              </div>

              <div className="md:col-span-3">
                <h3 className="text-3xl font-bold text-gray-900 mb-2">Dr. Ramesh Kumar</h3>
                <p className="text-lg text-teal-600 font-semibold mb-6">MBBS, MD</p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  Dr. Ramesh Kumar is a highly experienced medical professional dedicated to providing exceptional healthcare services. With extensive training and years of practice, he specializes in comprehensive dental and medical care, ensuring every patient receives personalized attention and the best possible treatment outcomes.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-teal-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                      <GraduationCap size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Education</p>
                      <p className="text-gray-600">MBBS, MD - Advanced Medical Training</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                      <Award size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Experience</p>
                      <p className="text-gray-600">15+ years of clinical excellence</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-teal-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                      <Calendar size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Availability</p>
                      <p className="text-gray-600">Mon-Sat: 9:00 AM - 1:00 PM, 5:00 PM - 9:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
