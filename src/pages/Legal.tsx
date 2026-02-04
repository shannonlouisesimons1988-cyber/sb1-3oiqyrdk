import { AlertTriangle, FileText } from 'lucide-react';
import BackButton from '../components/BackButton';

export default function Legal() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-96 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2000"
            alt="Professional setting"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-blue-600/50"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center mx-auto mb-6">
            <FileText className="text-blue-600" size={48} />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Legal & Medical Disclaimer
          </h1>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <BackButton />
          <div className="bg-gradient-to-br from-red-50 to-orange-50 border-l-4 border-red-600 rounded-r-xl p-8 mb-12">
            <div className="flex items-start space-x-4">
              <AlertTriangle className="text-red-600 flex-shrink-0 mt-1" size={32} />
              <div>
                <h2 className="text-2xl font-bold text-red-900 mb-4">
                  Emergency Warning
                </h2>
                <p className="text-lg text-gray-800 leading-relaxed mb-4">
                  If you are experiencing a medical emergency or a mental health crisis, please call <strong>000 (Australia)</strong> or go to the nearest hospital emergency department immediately.
                </p>
                <p className="text-lg text-gray-800 leading-relaxed">
                  This website is not designed to provide emergency support or crisis intervention.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              Medical Disclaimer
            </h2>
            <div className="prose prose-lg text-gray-700 space-y-6 leading-relaxed">
              <p>
                The information provided on the Brain Save website is for general informational purposes only and is not intended to be a substitute for professional medical advice, diagnosis, or treatment.
              </p>
              <p>
                Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. Never disregard professional medical advice or delay in seeking it because of something you have read on this website.
              </p>
              <p>
                The content on this website, including text, graphics, images, and other material, is provided for educational and informational purposes only. It is not intended to be and should not be interpreted as medical advice or a diagnosis of any health or fitness problem, condition, or disease.
              </p>
              <p>
                Brain Save does not recommend or endorse any specific tests, physicians, products, procedures, opinions, or other information that may be mentioned on this website. Reliance on any information provided by Brain Save, its employees, contracted writers, or medical professionals presenting content for publication to Brain Save is solely at your own risk.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              Treatment Information
            </h2>
            <div className="prose prose-lg text-gray-700 space-y-6 leading-relaxed">
              <p>
                Information about treatments, including Transcranial Magnetic Stimulation (TMS), Ketamine Assisted Therapy, and MDMA Assisted Therapy, is provided for educational purposes. Treatment effectiveness varies by individual, and not all treatments are suitable for all patients.
              </p>
              <p>
                A comprehensive evaluation by a qualified medical professional is required before beginning any treatment program. All treatments are provided under the supervision of licensed medical professionals in accordance with applicable laws and regulations.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              No Doctor-Patient Relationship
            </h2>
            <div className="prose prose-lg text-gray-700 space-y-6 leading-relaxed">
              <p>
                Your use of this website and the information contained herein does not create a doctor-patient relationship between you and Brain Save or any of its physicians or staff members.
              </p>
              <p>
                The provision of information on this website is not intended to create, and does not create, a doctor-patient relationship. Any communication through this website does not constitute or create a doctor-patient relationship.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              Privacy & Confidentiality
            </h2>
            <div className="prose prose-lg text-gray-700 space-y-6 leading-relaxed">
              <p>
                Brain Save is committed to protecting your privacy and maintaining the confidentiality of your personal health information in accordance with Australian privacy laws and regulations.
              </p>
              <p>
                Please do not include confidential health information in any email or other communication sent through this website, as such communications may not be secure.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center text-gray-600">
            <p className="text-sm">
              Last updated: {new Date().toLocaleDateString('en-AU', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
