import React from 'react';
import { Button } from './ui/button';
import { useAuth } from '../contexts/AuthContext';
import { User, LogOut, Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';

interface HeaderProps {
  onNavigate: (section: string) => void;
  currentSection: string;
}

export function Header({ onNavigate, currentSection }: HeaderProps) {
  const { user, logout } = useAuth();

  const navItems = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'habitaciones', label: 'Habitaciones' },
    { id: 'menu', label: 'Menú' },
    { id: 'contacto', label: 'Contacto' }
  ];

  const NavItems = ({ mobile = false }) => (
    <>
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className={`px-4 py-2 rounded-lg transition-colors ${
            currentSection === item.id
              ? 'bg-blue-100 text-blue-700'
              : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50'
          } ${mobile ? 'w-full text-left' : ''}`}
        >
          {item.label}
        </button>
      ))}
    </>
  );

  return (
    <header className="bg-white/90 backdrop-blur-sm sticky top-0 z-50 border-b border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => onNavigate('inicio')}
              className="text-2xl text-blue-600 hover:text-blue-700 transition-colors"
            >
              🌊 Hotel Playero
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            <NavItems />
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-2">
            {user ? (
              <>
                <div className="hidden sm:flex items-center space-x-2">
                  <User className="h-4 w-4 text-blue-600" />
                  <span className="text-slate-700">{user.name}</span>
                  {user.role === 'admin' && (
                    <Button
                      onClick={() => onNavigate('admin')}
                      variant="outline"
                      size="sm"
                    >
                      Admin
                    </Button>
                  )}
                </div>
                <Button
                  onClick={logout}
                  variant="outline"
                  size="sm"
                  className="flex items-center space-x-2"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Cerrar sesión</span>
                </Button>
              </>
            ) : (
              <Button
                onClick={() => onNavigate('auth')}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Iniciar sesión
              </Button>
            )}

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="md:hidden">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <div className="flex flex-col space-y-2 mt-8">
                  <NavItems mobile />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}