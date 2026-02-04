import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle, Shield } from 'lucide-react';
import BackButton from '../../components/BackButton';

export default function PTSD() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-96 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=2000"
            alt="Peaceful mountain refuge"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-blue-600/50"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Post-Traumatic Stress Disorder
          </h1>
          <p className="text-xl text-blue-50 max-w-2xl mx-auto">
            Healing trauma in a safe, supported environment
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <BackButton />
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 mb-12">
            <div className="flex items-start space-x-4 mb-6">
              <Shield className="text-blue-600 flex-shrink-0 mt-1" size={32} />
              <div>
                <h2 className="text-3xl font-bold text-blue-900 mb-4">
                  Understanding PTSD
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  Trauma leaves an imprint on the body and brain. PTSD is not a disorder of the past, but a current physiological state where the alarm system is stuck on "high."
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Your nervous system is trying to protect you, but the ongoing state of high alert can make it difficult to feel safe, even when you are. This is not your fault, and with the right support, healing is possible.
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
                  <span>Flashbacks or intrusive memories of traumatic events</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Avoidance of people, places, or situations that remind you of the trauma</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Hypervigilance or feeling constantly on edge</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Emotional numbness or feeling disconnected</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Sleep disturbances or nightmares</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Difficulty trusting others or feeling safe</span>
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
                Our treatments focus on dampening the brain's fear center (amygdala) and strengthening the processing center (prefrontal cortex), allowing you to process trauma safely without being re-traumatized.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We combine advanced neuroscience approaches like TMS with evidence-based therapies such as MDMA-assisted and ketamine-assisted therapy, all delivered in a trauma-informed environment that prioritizes your safety and comfort.
              </p>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-12 rounded-r-xl">
            <h4 className="text-xl font-bold text-blue-900 mb-3 flex items-center">
              <AlertCircle className="mr-2" size={24} />
              When to Seek Support
            </h4>
            <p className="text-gray-700 leading-relaxed text-lg">
              When past events are impacting your ability to feel safe in the present, or when symptoms are interfering with your relationships, work, or daily functioning, professional support can make a significant difference.
            </p>
          </div>

          <div className="text-center bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8">
            <h3 className="text-3xl font-bold text-blue-900 mb-4">
              Healing Is Possible
            </h3>
            <p className="text-lg text-gray-700 mb-6">
              With the right support, you can process trauma and reclaim your sense of safety
            </p>
            <Link
              to="/contact"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
            >
              Take the First Step
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
