'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Linkedin, Facebook, Twitter } from 'lucide-react';
import { CustomCursor } from './components/CustomCursor';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/pages/HomePage';
import { ProgramsPage } from './components/pages/ProgramsPage';
import { EmployersPage } from './components/pages/EmployersPage';
import { AdmissionsPage } from './components/pages/AdmissionsPage';
import { FAQPage } from './components/pages/FAQPage';
import { ContactPage } from './components/pages/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const renderPage = () => {
    const pageProps = { onPageChange: setCurrentPage };
    
    switch (currentPage) {
      case 'home':
        return <HomePage {...pageProps} />;
      case 'programs':
        return <ProgramsPage {...pageProps} />;
      case 'employers':
        return <EmployersPage {...pageProps} />;
      case 'admissions':
        return <AdmissionsPage {...pageProps} />;
      case 'faq':
        return <FAQPage {...pageProps} />;
      case 'contact':
        return <ContactPage {...pageProps} />;
      default:
        return <HomePage {...pageProps} />;
    }
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-background flex items-center justify-center z-50">
        <div className="text-center">
          {/* Logo Animation */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8"
          >
            <div className="w-24 h-24 mx-auto bg-primary rounded-2xl flex items-center justify-center glow">
              <span className="text-primary-foreground text-4xl font-bold">C</span>
            </div>
          </motion.div>

          {/* Loading Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="space-y-4"
          >
            <h1 className="text-3xl font-bold text-primary">Copper Canyon Institute</h1>
            <p className="text-muted-foreground">Preparing you for legal excellence...</p>
          </motion.div>

          {/* Loading Spinner */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="mt-8"
          >
            <div className="w-8 h-8 mx-auto border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      {/* Custom Cursor */}
      <CustomCursor />
      
      {/* Navigation */}
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      
      {/* Page Content with Transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ 
            duration: 0.5, 
            ease: "easeInOut",
            type: "tween"
          }}
          className="relative"
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-card border-t border-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Logo & Description */}
            <div className="sm:col-span-2 lg:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold">C</span>
                </div>
                <span className="text-xl font-bold text-primary">Copper Canyon Institute</span>
              </div>
              <p className="text-muted-foreground mb-6 max-w-md">
                Transforming careers through comprehensive legal education. 
                Where excellence meets opportunity in the legal profession.
              </p>
              <div className="flex space-x-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Mail size={18} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Linkedin size={18} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Facebook size={18} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Twitter size={18} />
                </motion.button>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-primary mb-4">Quick Links</h3>
              <ul className="space-y-2 text-muted-foreground">
                {[
                  { name: 'Programs', page: 'programs' },
                  { name: 'Admissions', page: 'admissions' },
                  { name: 'Employers', page: 'employers' },
                  { name: 'FAQ', page: 'faq' },
                  { name: 'Contact', page: 'contact' }
                ].map((link) => (
                  <li key={link.name}>
                    <motion.button
                      whileHover={{ x: 5 }}
                      onClick={() => setCurrentPage(link.page)}
                      className="hover:text-primary transition-colors"
                    >
                      {link.name}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-bold text-primary mb-4">Contact Info</h3>
              <div className="space-y-3 text-muted-foreground text-sm">
                <div>
                  <p className="font-medium text-foreground">Phone</p>
                  <p>(555) 123-4567</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <p>info@coppercanyon.edu</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">Address</p>
                  <p>1234 Legal Drive<br />San Francisco, CA 94105</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-primary/20 mt-8 lg:mt-12 pt-6 lg:pt-8 text-center text-muted-foreground">
            <p className="text-sm sm:text-base">&copy; 2024 Copper Canyon Institute. All rights reserved.</p>
            <p className="mt-2 text-xs sm:text-sm">
              Accredited by NALCE • Licensed by the State of California • Equal Opportunity Institution
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}