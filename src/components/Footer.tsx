import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, ArrowRight } from 'lucide-react';
import { courses } from '../data/courses';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About Section */}
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="bg-blue-600 text-white p-2 rounded-lg font-bold text-xl tracking-wider">
                HSE
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white leading-tight">Academy</span>
                <span className="text-xs text-blue-400 font-semibold tracking-widest uppercase">Nowshera</span>
              </div>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              HSE Academy provides national and international certifications in Occupational Health and Safety. We offer professional training programs for individuals who want careers in health, safety, and environmental management.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-400 hover:text-white transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-700 hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 uppercase tracking-wider relative inline-block">
              Quick Links
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-blue-600 -mb-2"></span>
            </h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="hover:text-blue-400 transition-colors flex items-center group">
                  <ArrowRight className="w-4 h-4 mr-2 text-blue-600 group-hover:translate-x-1 transition-transform" />
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blue-400 transition-colors flex items-center group">
                  <ArrowRight className="w-4 h-4 mr-2 text-blue-600 group-hover:translate-x-1 transition-transform" />
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-blue-400 transition-colors flex items-center group">
                  <ArrowRight className="w-4 h-4 mr-2 text-blue-600 group-hover:translate-x-1 transition-transform" />
                  All Courses
                </Link>
              </li>
              <li>
                <Link to="/locations/nowshera" className="hover:text-blue-400 transition-colors flex items-center group">
                  <ArrowRight className="w-4 h-4 mr-2 text-blue-600 group-hover:translate-x-1 transition-transform" />
                  Safety Courses in Nowshera
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-400 transition-colors flex items-center group">
                  <ArrowRight className="w-4 h-4 mr-2 text-blue-600 group-hover:translate-x-1 transition-transform" />
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Courses */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 uppercase tracking-wider relative inline-block">
              Popular Courses
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-blue-600 -mb-2"></span>
            </h3>
            <ul className="space-y-3">
              {courses.slice(0, 5).map((course) => (
                <li key={course.id}>
                  <Link to={`/courses/${course.id}`} className="hover:text-blue-400 transition-colors flex items-center group">
                    <ArrowRight className="w-4 h-4 mr-2 text-blue-600 group-hover:translate-x-1 transition-transform" />
                    {course.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 uppercase tracking-wider relative inline-block">
              Contact Us
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-blue-600 -mb-2"></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-blue-500 shrink-0 mt-1" />
                <span>
                  2nd Floor, Opposite Flying Coach Adda,<br />
                  Allah Ho Akbar Plaza,<br />
                  Nowshera, KPK, Pakistan, 24110
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-blue-500 shrink-0" />
                <a href="tel:+923121919645" className="hover:text-white transition-colors">
                  +92 312 1919645
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-blue-500 shrink-0" />
                <a href="mailto:info@hseacademy.com" className="hover:text-white transition-colors">
                  info@hseacademy.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 mb-4 md:mb-0">
            &copy; {currentYear} HSE Academy Nowshera. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-500">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
