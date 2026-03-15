import { Link } from 'react-router-dom';
import { AlertTriangle, Home } from 'lucide-react';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found | HSE Academy Nowshera"
        description="The page you are looking for does not exist."
      />
      <div className="min-h-[70vh] flex items-center justify-center bg-slate-50 py-16">
        <div className="text-center px-4">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-red-100 text-red-600 rounded-full mb-8">
            <AlertTriangle className="w-12 h-12" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">404 - Page Not Found</h1>
          <p className="text-lg text-slate-600 mb-8 max-w-md mx-auto">
            Oops! The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-blue-600/30"
          >
            <Home className="w-5 h-5 mr-2" />
            Back to Home
          </Link>
        </div>
      </div>
    </>
  );
}
