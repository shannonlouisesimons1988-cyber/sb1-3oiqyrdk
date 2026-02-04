import { MapPin, Phone, Clock } from 'lucide-react';
import BackButton from '../components/BackButton';

const locations = [
  {
    name: 'Broadmeadow',
    address: 'Unit 3, 7-9 Lambton Road',
    suburb: 'Broadmeadow NSW 2292',
    phone: 'Contact for details',
    image: 'https://images.unsplash.com/photo-1495567720989-cebdbdd97913?q=80&w=1000',
  },
  {
    name: 'Toronto',
    address: 'Suite 5, Specialist Medical Centre 2',
    suburb: 'Excelsior Parade, Toronto NSW 2283',
    phone: 'Contact for details',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1000',
  },
  {
    name: 'East Maitland',
    address: 'East Maitland Clinic',
    suburb: 'Address details available upon inquiry',
    phone: 'Contact for details',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1000',
  },
  {
    name: 'Watt St',
    address: '',
    suburb: '',
    phone: '',
    image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=1000',
  },
];

export default function Locations() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-96 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2000"
            alt="Calm water and mountains"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-blue-600/50"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Our Locations
          </h1>
          <p className="text-xl text-blue-50 max-w-2xl mx-auto">
            Find a Brain Save clinic near you
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BackButton />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {locations.map((location) => (
              <div
                key={location.name}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={location.image}
                    alt={location.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-bold text-blue-900 mb-6">
                    {location.name}
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <MapPin className="text-blue-600 mt-1 flex-shrink-0" size={24} />
                      <div>
                        <p className="text-gray-700 text-lg">{location.address}</p>
                        <p className="text-gray-600">{location.suburb}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="text-blue-600 flex-shrink-0" size={24} />
                      <p className="text-gray-700 text-lg">{location.phone}</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Clock className="text-blue-600 mt-1 flex-shrink-0" size={24} />
                      <div>
                        <p className="text-gray-700 text-lg">Operating Hours</p>
                        <p className="text-gray-600">Please contact us for availability</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 text-center">
            <h3 className="text-3xl font-bold text-blue-900 mb-4">
              Ready to Start Your Journey?
            </h3>
            <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
              Contact any of our locations to schedule a consultation and learn more about how we can help.
            </p>
            <a
              href="/contact"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
