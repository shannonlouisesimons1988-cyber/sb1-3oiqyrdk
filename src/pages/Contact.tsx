import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import BackButton from '../components/BackButton';

export default function Contact() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-96 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2000"
            alt="Open door with light"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-blue-600/50"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Get In Touch
          </h1>
          <p className="text-xl text-blue-50 max-w-2xl mx-auto">
            We're here to answer your questions and support your journey toward healing
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BackButton />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-4xl font-bold text-blue-900 mb-6">
                Reach Out to Us
              </h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Taking the first step can feel difficult. We understand, and we're here to make it as easy as possible.
                Whether you have questions about our treatments, want to schedule a consultation, or simply need someone
                to talk to about your options, we're ready to help.
              </p>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Phone className="text-blue-600 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="text-xl font-semibold text-blue-900 mb-2">Phone</h3>
                    <p className="text-gray-700">
                      Please contact your nearest clinic location for phone assistance
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Mail className="text-blue-600 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="text-xl font-semibold text-blue-900 mb-2">Email</h3>
                    <p className="text-gray-700">info@brainsave.com.au</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Clock className="text-blue-600 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="text-xl font-semibold text-blue-900 mb-2">Hours</h3>
                    <p className="text-gray-700">Please contact us for current operating hours</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-blue-900 mb-6">
                What to Expect
              </h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-blue-900 mb-2">1. Initial Contact</h4>
                  <p className="text-gray-700 leading-relaxed">
                    Reach out by phone or email. Our team will listen to your concerns without judgment
                    and help you understand your options.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-blue-900 mb-2">2. Assessment</h4>
                  <p className="text-gray-700 leading-relaxed">
                    We'll schedule a comprehensive evaluation with one of our medical professionals to
                    understand your unique situation and needs.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-blue-900 mb-2">3. Treatment Plan</h4>
                  <p className="text-gray-700 leading-relaxed">
                    Together, we'll develop a personalized treatment plan that addresses your specific
                    challenges and goals.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-blue-900 mb-2">4. Ongoing Support</h4>
                  <p className="text-gray-700 leading-relaxed">
                    Throughout your treatment, our team will be there to support you, answer questions,
                    and adjust your care as needed.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-4xl font-bold text-blue-900 mb-8 text-center">
              Our Clinic Locations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Broadmeadow</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <MapPin className="text-blue-600 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="text-gray-700">Unit 3, 7-9 Lambton Road</p>
                      <p className="text-gray-700">Broadmeadow NSW 2292</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Toronto</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <MapPin className="text-blue-600 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="text-gray-700">Suite 5, Specialist Medical Centre 2</p>
                      <p className="text-gray-700">Excelsior Parade, Toronto NSW 2283</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">East Maitland</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <MapPin className="text-blue-600 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="text-gray-700">East Maitland Clinic</p>
                      <p className="text-gray-700">Address details available upon inquiry</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">Watt St</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <MapPin className="text-blue-600 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="text-gray-700">Details to be confirmed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-orange-50 border-l-4 border-red-600 rounded-r-xl p-8 text-center">
            <h3 className="text-2xl font-bold text-red-900 mb-4">
              In Crisis?
            </h3>
            <p className="text-lg text-gray-800 mb-4">
              If you're experiencing a mental health crisis or emergency, please don't wait.
            </p>
            <p className="text-xl font-bold text-red-900">
              Call 000 or go to your nearest hospital emergency department immediately
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
