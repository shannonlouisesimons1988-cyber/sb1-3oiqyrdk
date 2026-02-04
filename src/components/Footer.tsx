import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Brain } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg">
                <Brain className="text-blue-900" size={32} strokeWidth={2.5} />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold">Brain Save</span>
                <span className="text-xs text-blue-300 font-semibold tracking-wide uppercase">Psychiatric Care</span>
              </div>
            </div>
            <p className="text-blue-100 leading-relaxed">
              Pioneering trauma-informed care through advanced neuroscience and compassionate connection.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-blue-100 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-blue-100 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services/tms" className="text-blue-100 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/conditions/depression" className="text-blue-100 hover:text-white transition-colors">
                  Conditions We Support
                </Link>
              </li>
              <li>
                <Link to="/locations" className="text-blue-100 hover:text-white transition-colors">
                  Locations
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-blue-100 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/legal" className="text-blue-100 hover:text-white transition-colors">
                  Legal & Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin size={20} className="mt-1 flex-shrink-0" />
                <div>
                  <p className="text-blue-100">Unit 3, 7-9 Lambton Road</p>
                  <p className="text-blue-100">Broadmeadow NSW 2292</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={20} />
                <span className="text-blue-100">Contact via our locations</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={20} />
                <span className="text-blue-100">info@brainsave.com.au</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-700 mt-8 pt-8 text-center">
          <p className="text-blue-100">
            &copy; {new Date().getFullYear()} Brain Save. All rights reserved.
          </p>
          <p className="text-blue-200 text-sm mt-2">
            If you are experiencing a mental health crisis, please call 000 or go to your nearest hospital emergency department.
          </p>
        </div>
      </div>
    </footer>
  );
}
