import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Calendar, MapPin, Users, Star, Wifi, Car, Coffee, Waves, Award, Shield, Phone, MessageCircle, Mail } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion, useScroll, useTransform } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';

interface ModernHomePageProps {
  onNavigate: (section: string) => void;
  onOpenChat: () => void;
}

export function ModernHomePage({ onNavigate, onOpenChat }: ModernHomePageProps) {
  const { user } = useAuth();
  const [checkInDate, setCheckInDate] = useState(new Date().toISOString().split('T')[0]);
  const [checkOutDate, setCheckOutDate] = useState(new Date(Date.now() + 86400000).toISOString().split('T')[0]);
  const [guests, setGuests] = useState('2');
  const [showContactDialog, setShowContactDialog] = useState(false);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  const handleReservation = () => {
    setShowContactDialog(true);
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `¡Hola! Me gustaría hacer una reservación para ${guests} huésped(es) desde ${checkInDate} hasta ${checkOutDate}. ¿Podrían ayudarme con la disponibilidad y precios?`
    );
    window.open(`https://wa.me/573001234567?text=${message}`, '_blank');
    setShowContactDialog(false);
    toast.success('Redirigiendo a WhatsApp...');
  };

  const handleCall = () => {
    window.open('tel:+573001234567', '_self');
    setShowContactDialog(false);
    toast.success('Iniciando llamada...');
  };

  const handleChat = () => {
    setShowContactDialog(false);
    onOpenChat();
    toast.success('Iniciando chat...');
  };

  const services = [
    {
      icon: <Wifi className="w-8 h-8" />,
      title: 'WiFi Gratis',
      description: 'Conexión de alta velocidad'
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: 'Estacionamiento',
      description: 'Seguro y gratuito'
    },
    {
      icon: <Coffee className="w-8 h-8" />,
      title: 'Restaurante',
      description: 'Gastronomía de primera'
    },
    {
      icon: <Waves className="w-8 h-8" />,
      title: 'Playa Privada',
      description: 'Acceso exclusivo'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Spa & Wellness',
      description: 'Relajación total'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Seguridad 24/7',
      description: 'Protección garantizada'
    }
  ];

  const experiences = [
    {
      title: 'Cenas bajo las estrellas',
      description: 'Experiencias gastronómicas únicas en la playa',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    },
    {
      title: 'Actividades acuáticas',
      description: 'Snorkel, kayak y deportes acuáticos',
      image: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    },
    {
      title: 'Spa & Bienestar',
      description: 'Tratamientos de relajación y renovación',
      image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax */}
        <motion.div 
          style={{ y: y1 }}
          className="absolute inset-0 w-full h-full"
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2940&q=80"
            alt="Vista panorámica del hotel frente a montañas"
            className="w-full h-full object-cover scale-110"
          />
        </motion.div>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 z-0"></div>
        
        {/* Content */}
        <div className="relative z-10 text-center text-white max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-8"
          >
            <p className="text-sm tracking-[0.3em] text-amber-300 mb-4 uppercase">
              Hotel y Restaurante
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl tracking-wide mb-6">
              SAMARIA BEACH HOUSE
            </h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto leading-relaxed">
              Un refugio de tranquilidad donde el lujo se encuentra con la naturaleza en perfecta armonía
            </p>
          </motion.div>

          {/* Reservation Widget */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <Card className="bg-white/95 backdrop-blur-lg border-0 shadow-2xl max-w-4xl mx-auto">
              <CardContent className="p-6 md:p-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                  <div className="space-y-2">
                    <label className="text-sm text-gray-600 tracking-wider">CHECK IN</label>
                    <Input
                      type="date"
                      value={checkInDate}
                      onChange={(e) => setCheckInDate(e.target.value)}
                      className="bg-gray-50 border-0 h-12"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm text-gray-600 tracking-wider">CHECK OUT</label>
                    <Input
                      type="date"
                      value={checkOutDate}
                      onChange={(e) => setCheckOutDate(e.target.value)}
                      className="bg-gray-50 border-0 h-12"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm text-gray-600 tracking-wider">HUÉSPEDES</label>
                    <Select value={guests} onValueChange={setGuests}>
                      <SelectTrigger className="bg-gray-50 border-0 h-12">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1,2,3,4,5,6].map(num => (
                          <SelectItem key={num} value={num.toString()}>
                            {num} {num === 1 ? 'Huésped' : 'Huéspedes'}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <Button
                    onClick={handleReservation}
                    size="lg"
                    className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white h-12 text-lg tracking-wider"
                  >
                    RESERVAR
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Contact Dialog */}
      <Dialog open={showContactDialog} onOpenChange={setShowContactDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl text-gray-800 mb-4">
              ¿Cómo te gustaría reservar?
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 p-4">
            <p className="text-gray-600 text-center mb-6">
              Elige tu método preferido para hacer la reservación
            </p>
            
            <div className="space-y-3">
              <Button
                onClick={handleWhatsApp}
                className="w-full h-14 bg-green-500 hover:bg-green-600 text-white flex items-center justify-center space-x-3"
              >
                <MessageCircle className="w-5 h-5" />
                <div className="text-left">
                  <div className="font-semibold">WhatsApp</div>
                  <div className="text-xs opacity-90">Respuesta inmediata</div>
                </div>
              </Button>
              
              <Button
                onClick={handleCall}
                className="w-full h-14 bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center space-x-3"
              >
                <Phone className="w-5 h-5" />
                <div className="text-left">
                  <div className="font-semibold">Llamar Ahora</div>
                  <div className="text-xs opacity-90">+57 300 123 4567</div>
                </div>
              </Button>
              
              <Button
                onClick={handleChat}
                className="w-full h-14 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white flex items-center justify-center space-x-3"
              >
                <MessageCircle className="w-5 h-5" />
                <div className="text-left">
                  <div className="font-semibold">Chat en Vivo</div>
                  <div className="text-xs opacity-90">Asesoría personalizada</div>
                </div>
              </Button>
            </div>
            
            <div className="text-center pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                💼 Para usuarios registrados: También pueden ver habitaciones disponibles
              </p>
              {user && (
                <Button
                  onClick={() => {
                    setShowContactDialog(false);
                    onNavigate('habitaciones');
                  }}
                  variant="outline"
                  className="mt-2"
                >
                  Ver Habitaciones
                </Button>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Services Section */}
      <section className="py-20 bg-gray-50 relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl tracking-wide text-gray-800 mb-6">
              Servicios Exclusivos
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cada detalle ha sido cuidadosamente diseñado para superar tus expectativas
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 text-center group relative z-10"
                style={{ opacity: 1 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white group-hover:scale-110 transition-transform shadow-lg">
                  {service.icon}
                </div>
                <h3 className="text-xl tracking-wide text-gray-800 mb-3 font-semibold">
                  {service.title}
                </h3>
                <p className="text-gray-600 font-medium">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experiences Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl tracking-wide text-gray-800 mb-6">
              Experiencias Únicas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Momentos inolvidables que transformarán tu estadía en recuerdos eternos
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {experiences.map((experience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-6">
                  <ImageWithFallback
                    src={experience.image}
                    alt={experience.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <h3 className="text-2xl tracking-wide mb-2">
                      {experience.title}
                    </h3>
                    <p className="opacity-90">
                      {experience.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl tracking-wide text-gray-800 mb-8">
              Reconocimientos
            </h2>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl md:text-6xl mb-4">⭐</div>
                <div className="text-2xl md:text-3xl tracking-wide text-amber-600 mb-2">5.0</div>
                <div className="text-gray-600">Calificación Google</div>
              </div>
              
              <div className="text-center">
                <div className="text-4xl md:text-6xl mb-4">🏆</div>
                <div className="text-2xl md:text-3xl tracking-wide text-amber-600 mb-2">#1</div>
                <div className="text-gray-600">Hotel en la región</div>
              </div>
              
              <div className="text-center">
                <div className="text-4xl md:text-6xl mb-4">🌟</div>
                <div className="text-2xl md:text-3xl tracking-wide text-amber-600 mb-2">2024</div>
                <div className="text-gray-600">Excelencia en servicio</div>
              </div>
              
              <div className="text-center">
                <div className="text-4xl md:text-6xl mb-4">🎖️</div>
                <div className="text-2xl md:text-3xl tracking-wide text-amber-600 mb-2">95%</div>
                <div className="text-gray-600">Huéspedes satisfechos</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}