import { Link } from 'react-router-dom';
import { Brain, ArrowRight } from 'lucide-react';
import BackButton from '../../components/BackButton';

export default function TMS() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-96 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2000"
            alt="Peaceful sky and mountains"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-blue-600/50"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center mx-auto mb-6">
            <Brain className="text-blue-600" size={48} />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Transcranial Magnetic Stimulation
          </h1>
          <p className="text-xl text-blue-50 max-w-2xl mx-auto">
            A non-invasive treatment that uses magnetic fields to stimulate brain cells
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
                Transcranial Magnetic Stimulation (TMS) is a non-invasive procedure that uses magnetic fields
                to stimulate nerve cells in the brain. It has been shown to be effective for treating depression,
                particularly when other treatments have not been successful.
              </p>
              <p>
                During a TMS session, an electromagnetic coil is placed against your scalp near your forehead.
                The electromagnet delivers a magnetic pulse that stimulates nerve cells in the region of your brain
                involved in mood control and depression.
              </p>
              <p>
                This treatment is safe, well-tolerated, and does not require anesthesia. Most people can return
                to their normal activities immediately after treatment.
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
                  <span>Sessions typically last 20-40 minutes</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="text-blue-600 mt-1 mr-2 flex-shrink-0" size={20} />
                  <span>Treatment course usually involves 5 sessions per week for 4-6 weeks</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="text-blue-600 mt-1 mr-2 flex-shrink-0" size={20} />
                  <span>No anesthesia required</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="text-blue-600 mt-1 mr-2 flex-shrink-0" size={20} />
                  <span>Can resume normal activities immediately</span>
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
                  <span>Patients who cannot tolerate medication side effects</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="text-blue-600 mt-1 mr-2 flex-shrink-0" size={20} />
                  <span>Those seeking non-medication alternatives</span>
                </li>
                <li className="flex items-start">
                  <ArrowRight className="text-blue-600 mt-1 mr-2 flex-shrink-0" size={20} />
                  <span>Certain anxiety and OCD conditions</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8">
            <h3 className="text-3xl font-bold text-blue-900 mb-4">
              Learn More About TMS
            </h3>
            <p className="text-lg text-gray-700 mb-6">
              Contact us to schedule a consultation and find out if TMS is right for you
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
