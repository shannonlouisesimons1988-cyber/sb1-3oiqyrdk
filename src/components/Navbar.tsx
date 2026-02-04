import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Brain } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [conditionsOpen, setConditionsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <Brain className="text-white" size={36} strokeWidth={2.5} />
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-blue-900 leading-tight tracking-tight">Brain Save</span>
                <span className="text-xs text-blue-600 font-semibold tracking-wide uppercase">Psychiatric Care</span>
              </div>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-lg transition-colors ${
                isActive('/') ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Home
            </Link>

            <div className="relative group">
              <button className="flex items-center space-x-1 text-lg text-gray-700 hover:text-blue-600 transition-colors">
                <span>About Us</span>
                <ChevronDown size={16} />
              </button>
              <div className="absolute left-0 mt-2 w-56 bg-white rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-2">
                  <Link
                    to="/about"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    About BrainSave
                  </Link>
                  <Link
                    to="/testimonials"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    Patient Testimonials
                  </Link>
                </div>
              </div>
            </div>

            <div className="relative group">
              <button className="flex items-center space-x-1 text-lg text-gray-700 hover:text-blue-600 transition-colors">
                <span>Services</span>
                <ChevronDown size={16} />
              </button>
              <div className="absolute left-0 mt-2 w-64 bg-white rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-2">
                  <Link
                    to="/services/tms"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    Transcranial Magnetic Stimulation (TMS)
                  </Link>
                  <Link
                    to="/services/ketamine"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    Ketamine Assisted Therapy
                  </Link>
                  <Link
                    to="/services/mdma"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    MDMA Assisted Therapy
                  </Link>
                </div>
              </div>
            </div>

            <div className="relative group">
              <button className="flex items-center space-x-1 text-lg text-gray-700 hover:text-blue-600 transition-colors">
                <span>Conditions</span>
                <ChevronDown size={16} />
              </button>
              <div className="absolute left-0 mt-2 w-64 bg-white rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-2">
                  <Link
                    to="/conditions/depression"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    Treatment Resistant Depression
                  </Link>
                  <Link
                    to="/conditions/ptsd"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    PTSD
                  </Link>
                  <Link
                    to="/conditions/anxiety"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    Anxiety & OCD
                  </Link>
                  <Link
                    to="/conditions/chronic-pain"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    Chronic Pain
                  </Link>
                  <Link
                    to="/conditions/tinnitus"
                    className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    Tinnitus
                  </Link>
                </div>
              </div>
            </div>

            <Link
              to="/locations"
              className={`text-lg transition-colors ${
                isActive('/locations') ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Locations
            </Link>
            <Link
              to="/contact"
              className={`text-lg transition-colors ${
                isActive('/contact') ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Contact
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-4">
            <Link
              to="/"
              className="block text-lg text-gray-700 hover:text-blue-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>

            <div>
              <button
                onClick={() => setAboutOpen(!aboutOpen)}
                className="flex items-center justify-between w-full text-lg text-gray-700 hover:text-blue-600 transition-colors"
              >
                <span>About Us</span>
                <ChevronDown size={16} className={`transform transition-transform ${aboutOpen ? 'rotate-180' : ''}`} />
              </button>
              {aboutOpen && (
                <div className="mt-2 ml-4 space-y-2">
                  <Link
                    to="/about"
                    className="block text-gray-600 hover:text-blue-600 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    About BrainSave
                  </Link>
                  <Link
                    to="/testimonials"
                    className="block text-gray-600 hover:text-blue-600 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Patient Testimonials
                  </Link>
                </div>
              )}
            </div>

            <div>
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="flex items-center justify-between w-full text-lg text-gray-700 hover:text-blue-600 transition-colors"
              >
                <span>Services</span>
                <ChevronDown size={16} className={`transform transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {servicesOpen && (
                <div className="mt-2 ml-4 space-y-2">
                  <Link
                    to="/services/tms"
                    className="block text-gray-600 hover:text-blue-600 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    TMS
                  </Link>
                  <Link
                    to="/services/ketamine"
                    className="block text-gray-600 hover:text-blue-600 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Ketamine Assisted Therapy
                  </Link>
                  <Link
                    to="/services/mdma"
                    className="block text-gray-600 hover:text-blue-600 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    MDMA Assisted Therapy
                  </Link>
                </div>
              )}
            </div>

            <div>
              <button
                onClick={() => setConditionsOpen(!conditionsOpen)}
                className="flex items-center justify-between w-full text-lg text-gray-700 hover:text-blue-600 transition-colors"
              >
                <span>Conditions</span>
                <ChevronDown size={16} className={`transform transition-transform ${conditionsOpen ? 'rotate-180' : ''}`} />
              </button>
              {conditionsOpen && (
                <div className="mt-2 ml-4 space-y-2">
                  <Link
                    to="/conditions/depression"
                    className="block text-gray-600 hover:text-blue-600 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Treatment Resistant Depression
                  </Link>
                  <Link
                    to="/conditions/ptsd"
                    className="block text-gray-600 hover:text-blue-600 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    PTSD
                  </Link>
                  <Link
                    to="/conditions/anxiety"
                    className="block text-gray-600 hover:text-blue-600 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Anxiety & OCD
                  </Link>
                  <Link
                    to="/conditions/chronic-pain"
                    className="block text-gray-600 hover:text-blue-600 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Chronic Pain
                  </Link>
                  <Link
                    to="/conditions/tinnitus"
                    className="block text-gray-600 hover:text-blue-600 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Tinnitus
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/locations"
              className="block text-lg text-gray-700 hover:text-blue-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Locations
            </Link>
            <Link
              to="/contact"
              className="block text-lg text-gray-700 hover:text-blue-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
