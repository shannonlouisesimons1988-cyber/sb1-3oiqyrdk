import { Link } from 'react-router-dom';
import { Brain, Heart, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative h-[600px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2000"
            alt="Mountain peak at sunrise"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-600/60"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            How We Help
          </h1>
          <p className="text-xl md:text-2xl text-blue-50 mb-8 leading-relaxed">
            Pioneering trauma-informed care through advanced neuroscience and compassionate connection
          </p>
          <Link
            to="/contact"
            className="inline-block bg-white text-blue-900 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-50 transition-colors shadow-lg"
          >
            Book a Consultation
          </Link>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We offer advanced, evidence-based treatments delivered with care and understanding
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link to="/services/tms" className="group">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow h-full">
                <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mb-6">
                  <Brain className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-4 group-hover:text-blue-600 transition-colors">
                  Transcranial Magnetic Stimulation
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  A non-invasive therapy that uses magnetic fields to stimulate nerve cells in the brain, offering relief when medication alone hasn't worked.
                </p>
              </div>
            </Link>

            <Link to="/services/ketamine" className="group">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow h-full">
                <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mb-6">
                  <Heart className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-4 group-hover:text-blue-600 transition-colors">
                  Ketamine Assisted Therapy
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  A carefully supervised approach that combines low-dose ketamine with therapeutic support to help process trauma and depression.
                </p>
              </div>
            </Link>

            <Link to="/services/mdma" className="group">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow h-full">
                <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mb-6">
                  <Users className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-4 group-hover:text-blue-600 transition-colors">
                  MDMA Assisted Therapy
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  An innovative, research-backed treatment that helps individuals process trauma in a safe, supported environment.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1000"
                alt="Peaceful mountain landscape"
                className="rounded-xl shadow-lg"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-blue-900 mb-6">
                A Different Approach to Healing
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                At Brain Save, we understand that traditional treatments don't work for everyone. Our approach combines cutting-edge neuroscience with genuine compassion and understanding.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                We believe healing happens in an environment of safety, respect, and connection. Every treatment is designed to honor your experience and support your journey toward wellness.
              </p>
              <Link
                to="/about"
                className="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
              >
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-blue-900 mb-6">
            You Don't Have to Face This Alone
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Whether you're struggling with depression, trauma, anxiety, or chronic pain, we're here to help you find a path forward.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
          >
            Get In Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
