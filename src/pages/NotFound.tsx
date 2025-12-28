import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-midnight-blue via-darker-blue to-midnight-blue flex items-center justify-center px-4">
      <Helmet>
        <title>404 - Page Not Found | BYZAS VIP Transport</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl"
      >
        <motion.h1
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-9xl font-display font-bold text-brushed-gold mb-4"
        >
          404
        </motion.h1>

        <h2 className="text-3xl font-display font-bold text-white mb-4">
          Page Not Found
        </h2>

        <p className="text-lg text-gray-300 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-brushed-gold text-midnight-blue font-semibold rounded-lg hover:bg-brushed-gold/90 transition-all duration-200"
          >
            <Home className="h-5 w-5" />
            <span>Back to Home</span>
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-darker-blue border border-brushed-gold/30 text-white font-semibold rounded-lg hover:border-brushed-gold/60 transition-all duration-200"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Go Back</span>
          </button>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700">
          <p className="text-gray-400 mb-4">Looking for something specific?</p>
          <div className="flex flex-wrap gap-3 justify-center text-sm">
            <Link to="/services" className="text-brushed-gold hover:underline">Services</Link>
            <span className="text-gray-600">•</span>
            <Link to="/fleet" className="text-brushed-gold hover:underline">Fleet</Link>
            <span className="text-gray-600">•</span>
            <Link to="/blog" className="text-brushed-gold hover:underline">Blog</Link>
            <span className="text-gray-600">•</span>
            <Link to="/contact" className="text-brushed-gold hover:underline">Contact</Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
