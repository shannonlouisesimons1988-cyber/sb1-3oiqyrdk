import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle, Volume2 } from 'lucide-react';
import BackButton from '../../components/BackButton';

export default function Tinnitus() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-96 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2000"
            alt="Quiet forest scene"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-blue-600/50"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Tinnitus
          </h1>
          <p className="text-xl text-blue-50 max-w-2xl mx-auto">
            Finding relief from persistent ringing and buzzing
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <BackButton />
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 mb-12">
            <div className="flex items-start space-x-4 mb-6">
              <Volume2 className="text-blue-600 flex-shrink-0 mt-1" size={32} />
              <div>
                <h2 className="text-3xl font-bold text-blue-900 mb-4">
                  Understanding Tinnitus
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  Tinnitus is a ringing or buzzing in the ears that has no external source. It's often linked to overactivity in the auditory cortex—the part of the brain that processes sound.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  While tinnitus is common, when it becomes constant and intrusive, it can significantly impact your quality of life, making it difficult to concentrate, sleep, or find moments of peace.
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
                  <span>Constant ringing, buzzing, or hissing sounds</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Sounds that vary in pitch and intensity</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Difficulty concentrating due to the noise</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Sleep disturbances caused by persistent sounds</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Increased stress and anxiety</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Symptoms that worsen in quiet environments</span>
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
                By targeting the auditory cortex with treatments like TMS, we can help suppress the overactive neurons responsible for the phantom sound. This approach addresses tinnitus at its neurological source.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our treatment aims to reduce both the intensity and the distress associated with tinnitus, helping you regain focus, sleep better, and experience more moments of quiet.
              </p>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-12 rounded-r-xl">
            <h4 className="text-xl font-bold text-blue-900 mb-3 flex items-center">
              <AlertCircle className="mr-2" size={24} />
              When to Seek Support
            </h4>
            <p className="text-gray-700 leading-relaxed text-lg">
              When the noise disrupts your sleep or quality of life, or when you find yourself avoiding quiet situations because the tinnitus becomes overwhelming, it's worth exploring treatment options.
            </p>
          </div>

          <div className="text-center bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8">
            <h3 className="text-3xl font-bold text-blue-900 mb-4">
              Find Relief from Tinnitus
            </h3>
            <p className="text-lg text-gray-700 mb-6">
              Learn how we can help reduce the impact of tinnitus on your daily life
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
