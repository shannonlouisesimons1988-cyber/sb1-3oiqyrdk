import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import BackButton from '../../components/BackButton';

export default function Ketamine() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-96 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2000"
            alt="Calm water reflecting sky"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-blue-600/50"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center mx-auto mb-6">
            <Heart className="text-blue-600" size={48} />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Ketamine Assisted Therapy
          </h1>
          <p className="text-xl text-blue-50 max-w-2xl mx-auto">
            A carefully supervised approach combining medication with therapeutic support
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
                Ketamine Assisted Therapy represents a breakthrough approach to treating depression, PTSD,
                and other mental health conditions. When used in a controlled, therapeutic setting, low-dose
                ketamine can help create new neural pathways and provide rapid relief from severe symptoms.
              </p>
              <p>
                This treatment combines the pharmacological effects of ketamine with psychological support,
                allowing patients to process difficult emotions and experiences in a safe, supervised environment.
              </p>
              <p>
                Our approach prioritizes your safety and comfort throughout the entire process. All sessions
                are conducted under medical supervision with appropriate monitoring and support.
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
                  <span>Comprehensive assessment before treatment begins</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="text-blue-600 mt-1 mr-2 flex-shrink-0" size={20} />
                  <span>Treatment in a calm, comfortable environment</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="text-blue-600 mt-1 mr-2 flex-shrink-0" size={20} />
                  <span>Continuous medical monitoring during sessions</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="text-blue-600 mt-1 mr-2 flex-shrink-0" size={20} />
                  <span>Integration support after each session</span>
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
                  <span>Treatment-resistant depression</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="text-blue-600 mt-1 mr-2 flex-shrink-0" size={20} />
                  <span>PTSD and complex trauma</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="text-blue-600 mt-1 mr-2 flex-shrink-0" size={20} />
                  <span>Severe anxiety conditions</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="text-blue-600 mt-1 mr-2 flex-shrink-0" size={20} />
                  <span>Chronic pain with psychological components</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8">
            <h3 className="text-3xl font-bold text-blue-900 mb-4">
              Is Ketamine Therapy Right for You?
            </h3>
            <p className="text-lg text-gray-700 mb-6">
              Schedule a consultation to discuss whether this treatment approach may be helpful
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
