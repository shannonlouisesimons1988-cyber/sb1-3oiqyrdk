import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle, Heart } from 'lucide-react';
import BackButton from '../../components/BackButton';

export default function Depression() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-96 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2000"
            alt="Dawn breaking over mountains"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-blue-600/50"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Treatment Resistant Depression
          </h1>
          <p className="text-xl text-blue-50 max-w-2xl mx-auto">
            When standard treatments haven't worked, there is still hope
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <BackButton />
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 mb-12">
            <div className="flex items-start space-x-4 mb-6">
              <Heart className="text-blue-600 flex-shrink-0 mt-1" size={32} />
              <div>
                <h2 className="text-3xl font-bold text-blue-900 mb-4">
                  Understanding Treatment Resistant Depression
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  Depression is more than just sadness; it is a persistent heaviness that can make daily life feel impossible. When standard medications haven't worked, it is not a failure of will—it is often a biological hurdle.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  You deserve support that meets you where you are, without judgment, and with the understanding that your experience is real and valid.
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
                  <span>Persistent low mood that doesn't lift</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Loss of interest in activities you once enjoyed</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Changes in sleep patterns (too much or too little)</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Persistent fatigue and low energy</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Feelings of worthlessness or excessive guilt</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Difficulty concentrating or making decisions</span>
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
                We utilize neurostimulation (TMS) and novel pharmacotherapies to "reset" neural pathways, offering hope when other treatments have not worked.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our approach combines advanced neuroscience with compassionate care, recognizing that healing requires both effective treatment and genuine human connection.
              </p>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-12 rounded-r-xl">
            <h4 className="text-xl font-bold text-blue-900 mb-3 flex items-center">
              <AlertCircle className="mr-2" size={24} />
              When to Seek Support
            </h4>
            <p className="text-gray-700 leading-relaxed text-lg">
              If you have tried two or more antidepressants without relief, or if depression is significantly impacting your daily life, it may be time to explore alternative treatment approaches.
            </p>
          </div>

          <div className="text-center bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8">
            <h3 className="text-3xl font-bold text-blue-900 mb-4">
              You Don't Have to Keep Struggling
            </h3>
            <p className="text-lg text-gray-700 mb-6">
              There are treatment options that can help, even when previous attempts haven't worked
            </p>
            <Link
              to="/contact"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
            >
              Reach Out Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
