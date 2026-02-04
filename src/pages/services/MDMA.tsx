import { Link } from 'react-router-dom';
import { Users, ArrowRight } from 'lucide-react';
import BackButton from '../../components/BackButton';

export default function MDMA() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-96 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2000"
            alt="Peaceful nature scene"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-blue-600/50"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center mx-auto mb-6">
            <Users className="text-blue-600" size={48} />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            MDMA Assisted Therapy
          </h1>
          <p className="text-xl text-blue-50 max-w-2xl mx-auto">
            Research-backed treatment for processing trauma in a safe environment
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <BackButton />
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 mb-12">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              Treatment Overview
            </h2>
            <div className="prose prose-lg text-gray-700 leading-relaxed space-y-4">
              <p>
                MDMA Assisted Therapy is an innovative, evidence-based treatment approach that combines
                psychotherapy with the controlled use of MDMA. This treatment has shown remarkable results
                in clinical trials for PTSD and complex trauma.
              </p>
              <p>
                MDMA works by reducing activity in the amygdala (the brain's fear center) while increasing
                connection and trust, allowing individuals to process traumatic memories without being
                overwhelmed by fear or emotional pain.
              </p>
              <p>
                All sessions are conducted in a carefully controlled, therapeutic environment with trained
                professionals. Your safety, comfort, and wellbeing are our highest priorities throughout
                the entire treatment process.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                What to Expect
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <ArrowRight className="text-blue-600 mt-1 mr-2 flex-shrink-0" size={20} />
                  <span>Thorough screening and preparation sessions</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="text-blue-600 mt-1 mr-2 flex-shrink-0" size={20} />
                  <span>Treatment sessions in a safe, supportive setting</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="text-blue-600 mt-1 mr-2 flex-shrink-0" size={20} />
                  <span>Continuous professional support and monitoring</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="text-blue-600 mt-1 mr-2 flex-shrink-0" size={20} />
                  <span>Integration sessions to process experiences</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                Who May Benefit
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <ArrowRight className="text-blue-600 mt-1 mr-2 flex-shrink-0" size={20} />
                  <span>PTSD and complex trauma</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="text-blue-600 mt-1 mr-2 flex-shrink-0" size={20} />
                  <span>Treatment-resistant conditions</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="text-blue-600 mt-1 mr-2 flex-shrink-0" size={20} />
                  <span>Those seeking alternatives to traditional therapy</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="text-blue-600 mt-1 mr-2 flex-shrink-0" size={20} />
                  <span>Patients committed to the full treatment protocol</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-12 rounded-r-xl">
            <h4 className="text-xl font-bold text-blue-900 mb-3">
              Evidence-Based Care
            </h4>
            <p className="text-gray-700 leading-relaxed">
              MDMA Assisted Therapy has undergone rigorous clinical trials and has been granted
              Breakthrough Therapy designation. We follow strict protocols to ensure the highest
              standards of safety and effectiveness.
            </p>
          </div>

          <div className="text-center bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8">
            <h3 className="text-3xl font-bold text-blue-900 mb-4">
              Learn More About This Treatment
            </h3>
            <p className="text-lg text-gray-700 mb-6">
              Contact us to discuss whether MDMA Assisted Therapy may be appropriate for your needs
            </p>
            <Link
              to="/contact"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
