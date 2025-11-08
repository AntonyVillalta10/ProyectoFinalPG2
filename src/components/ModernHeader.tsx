import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { useAuth } from '../contexts/AuthContext';
import { User, LogOut, Menu, X, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ModernHeaderProps {
  onNavigate: (section: string) => void;
  currentSection: string;
  isScrolled?: boolean;
}

export function ModernHeader({ onNavigate, currentSection, isScrolled = false }: ModernHeaderProps) {
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'inicio', label: 'INICIO' },
    { id: 'habitaciones', label: 'HOTEL' },
    { id: 'menu', label: 'RESTAURANTE' },
    { id: 'actividades', label: 'ACTIVIDADES' },
    { id: 'eventos', label: 'EVENTOS' },
    { id: 'contacto', label: 'CONTACTO' }
  ];

  // Add "Lugares que Visitar" for members
  if (user?.role === 'member') {
    navItems.splice(-1, 0, { id: 'lugares', label: 'LUGARES' });
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-lg shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => onNavigate('inicio')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl">🏖️</span>
            </div>
            <div className={`transition-colors ${
              isScrolled ? 'text-gray-800' : 
              currentSection === 'inicio' ? 'text-white' : 'text-gray-800'
            }`}>
              <div className="text-lg tracking-wider">HOTEL Y RESTAURANTE</div>
              <div className="text-2xl tracking-widest -mt-1">SAMARIA BEACH HOUSE</div>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <motion.button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative text-sm tracking-wider transition-colors duration-300 ${
                  currentSection === item.id
                    ? 'text-amber-600'
                    : isScrolled 
                      ? 'text-gray-700 hover:text-amber-600' 
                      : currentSection === 'inicio' 
                        ? 'text-white/90 hover:text-white' 
                        : 'text-gray-700 hover:text-amber-600'
                }`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -2 }}
              >
                {item.label}
                {currentSection === item.id && (
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-orange-500"
                    layoutId="activeTab"
                  />
                )}
              </motion.button>
            ))}
            
            {/* Live indicator */}
            <div className="flex items-center space-x-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-200">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm tracking-wider text-red-600 font-medium">
                LIVE
              </span>
            </div>
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="hidden md:flex items-center space-x-3">
                <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${
                  isScrolled 
                    ? 'bg-gray-100 text-gray-700' 
                    : currentSection === 'inicio' 
                      ? 'bg-white/20 text-white' 
                      : 'bg-gray-100 text-gray-700'
                }`}>
                  <User className="h-4 w-4" />
                  <span className="text-sm">{user.name}</span>
                  {user.role === 'member' && (
                    <span className="text-xs bg-amber-500 text-white px-2 py-0.5 rounded-full">
                      MEMBER
                    </span>
                  )}
                </div>
                {user.role === 'admin' && (
                  <Button
                    onClick={() => onNavigate('admin')}
                    variant="outline"
                    size="sm"
                    className={isScrolled || currentSection !== 'inicio' ? '' : 'border-white/30 text-white hover:bg-white/10'}
                  >
                    Admin
                  </Button>
                )}
                <Button
                  onClick={logout}
                  variant="outline"
                  size="sm"
                  className={isScrolled || currentSection !== 'inicio' ? '' : 'border-white/30 text-white hover:bg-white/10'}
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <Button
                onClick={() => onNavigate('auth')}
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white border-0"
              >
                Iniciar sesión
              </Button>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className={`lg:hidden ${
                isScrolled 
                  ? 'text-gray-700' 
                  : currentSection === 'inicio' 
                    ? 'text-white' 
                    : 'text-gray-700'
              }`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/95 backdrop-blur-lg border-t border-gray-200"
          >
            <div className="px-6 py-4 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left py-2 text-sm tracking-wider transition-colors ${
                    currentSection === item.id ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              {user && (
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-2 text-gray-700 mb-2">
                    <User className="h-4 w-4" />
                    <span className="text-sm">{user.name}</span>
                    {user.role === 'member' && (
                      <span className="text-xs bg-amber-500 text-white px-2 py-0.5 rounded-full">
                        MEMBER
                      </span>
                    )}
                  </div>
                  <Button
                    onClick={logout}
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    Cerrar sesión
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}