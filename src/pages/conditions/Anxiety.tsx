import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle, Repeat } from 'lucide-react';
import BackButton from '../../components/BackButton';

export default function Anxiety() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-96 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1511884642898-4c92249e20b6?q=80&w=2000"
            alt="Calm water and open sky"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-blue-600/50"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Anxiety & OCD
          </h1>
          <p className="text-xl text-blue-50 max-w-2xl mx-auto">
            Breaking free from cycles of worry and repetitive thoughts
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <BackButton />
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 mb-12">
            <div className="flex items-start space-x-4 mb-6">
              <Repeat className="text-blue-600 flex-shrink-0 mt-1" size={32} />
              <div>
                <h2 className="text-3xl font-bold text-blue-900 mb-4">
                  Understanding Anxiety & OCD
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  Anxiety and OCD are loops of worry that the brain struggles to exit. It's like being stuck on a mental treadmill—your mind keeps running but you can't seem to reach solid ground.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  These conditions are not about being "too worried" or "too particular." They involve real changes in brain circuits that can make it incredibly difficult to break free from intrusive thoughts and compulsive behaviors.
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
                  <span>Intrusive, unwanted thoughts that won't go away</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Repetitive behaviors or mental rituals (compulsions)</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Physical tension and muscle tightness</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Racing heart or difficulty breathing</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Persistent worry about multiple areas of life</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Avoidance of situations that trigger anxiety</span>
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
                We target the neural circuits responsible for "error detection" and worry, helping to quiet the internal noise that keeps you trapped in cycles of anxiety.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Through treatments like TMS and carefully supervised pharmacotherapy, we can help regulate the brain regions involved in anxiety and compulsive behaviors, giving you relief and the space to engage in effective therapy.
              </p>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-12 rounded-r-xl">
            <h4 className="text-xl font-bold text-blue-900 mb-3 flex items-center">
              <AlertCircle className="mr-2" size={24} />
              When to Seek Support
            </h4>
            <p className="text-gray-700 leading-relaxed text-lg">
              When worry prevents you from working, socializing, or resting, or when compulsions take up significant time each day and interfere with your quality of life, it's time to reach out for help.
            </p>
          </div>

          <div className="text-center bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8">
            <h3 className="text-3xl font-bold text-blue-900 mb-4">
              You Can Find Relief
            </h3>
            <p className="text-lg text-gray-700 mb-6">
              Advanced treatments can help break the cycle of anxiety and give you back control
            </p>
            <Link
              to="/contact"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
            >
              Get Help Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
