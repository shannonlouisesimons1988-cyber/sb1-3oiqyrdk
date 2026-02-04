import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle, Activity } from 'lucide-react';
import BackButton from '../../components/BackButton';

export default function ChronicPain() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-96 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2000"
            alt="Sunrise over peaceful waters"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-blue-600/50"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Chronic Pain
          </h1>
          <p className="text-xl text-blue-50 max-w-2xl mx-auto">
            Addressing pain through the nervous system
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <BackButton />
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 mb-12">
            <div className="flex items-start space-x-4 mb-6">
              <Activity className="text-blue-600 flex-shrink-0 mt-1" size={32} />
              <div>
                <h2 className="text-3xl font-bold text-blue-900 mb-4">
                  Understanding Chronic Pain
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  Chronic pain is often a condition of the nervous system, where pain signals become amplified over time. Even after an initial injury has healed, the nervous system can continue sending pain messages.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  This is not "all in your head"—it is a real, physiological process. Your pain is valid, and there are treatments that can help turn down the volume on these persistent signals.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center space-x-3 mb-6">
                <AlertCircle className="text-blue-600" size={28} />
                <h3 className="text-2xl font-bold text-blue-900">
                  Common Symptoms
                </h3>
              </div>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Persistent pain lasting longer than 3 months</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Pain that continues after an injury has healed</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Fatigue and low energy</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Changes in mood, including depression or anxiety</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Difficulty sleeping due to pain</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Reduced ability to participate in daily activities</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center space-x-3 mb-6">
                <CheckCircle className="text-blue-600" size={28} />
                <h3 className="text-2xl font-bold text-blue-900">
                  How We Help
                </h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">
                Therapies like TMS can modulate the brain's pain perception networks, turning down the volume on pain signals. By targeting specific areas of the brain involved in processing pain, we can help reduce the intensity and frequency of chronic pain.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We also recognize that chronic pain often exists alongside depression and anxiety. Our comprehensive approach addresses both the pain itself and its emotional impacts.
              </p>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-12 rounded-r-xl">
            <h4 className="text-xl font-bold text-blue-900 mb-3 flex items-center">
              <AlertCircle className="mr-2" size={24} />
              When to Seek Support
            </h4>
            <p className="text-gray-700 leading-relaxed text-lg">
              When pain management medication is no longer effective or is causing unwanted side effects, or when pain is significantly limiting your ability to work, socialize, or enjoy life, it may be time to explore alternative treatment approaches.
            </p>
          </div>

          <div className="text-center bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8">
            <h3 className="text-3xl font-bold text-blue-900 mb-4">
              Find Relief from Chronic Pain
            </h3>
            <p className="text-lg text-gray-700 mb-6">
              Discover treatment options that address pain at its neurological source
            </p>
            <Link
              to="/contact"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
            >
              Schedule a Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
