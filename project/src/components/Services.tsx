import { Stethoscope, Sparkles, Activity, Smile, Scissors, Baby, AlertCircle } from 'lucide-react';

const services = [
  {
    icon: Stethoscope,
    title: 'General Checkup',
    description: 'Comprehensive health assessments and preventive care for overall wellness'
  },
  {
    icon: Sparkles,
    title: 'Dental Cleaning / Scaling',
    description: 'Professional teeth cleaning to maintain optimal oral hygiene'
  },
  {
    icon: Activity,
    title: 'Root Canal Treatment',
    description: 'Advanced endodontic care to save damaged or infected teeth'
  },
  {
    icon: Smile,
    title: 'Teeth Whitening',
    description: 'Safe and effective teeth whitening for a brighter smile'
  },
  {
    icon: Scissors,
    title: 'Braces & Aligners',
    description: 'Orthodontic solutions for perfectly aligned teeth'
  },
  {
    icon: Baby,
    title: 'Pediatric Dentistry',
    description: 'Specialized dental care for children in a friendly environment'
  },
  {
    icon: AlertCircle,
    title: 'Emergency Dental Care',
    description: 'Immediate attention for urgent dental problems and injuries'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive dental and medical care services tailored to meet your healthcare needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition group"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-teal-100 text-teal-600 rounded-full mb-4 group-hover:bg-teal-600 group-hover:text-white transition">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
