import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Bed, Coffee, Wifi, Car, Waves, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomePageProps {
  onNavigate: (section: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const services = [
    {
      icon: Bed,
      title: 'Habitaciones Premium',
      description: 'Cómodas habitaciones con vista al mar',
      action: () => onNavigate('habitaciones')
    },
    {
      icon: Coffee,
      title: 'Restaurante Gourmet',
      description: 'Deliciosa gastronomía local e internacional',
      action: () => onNavigate('menu')
    },
    {
      icon: Wifi,
      title: 'WiFi Gratuito',
      description: 'Conexión de alta velocidad en todo el hotel',
      action: () => {}
    },
    {
      icon: Car,
      title: 'Estacionamiento',
      description: 'Espacios seguros para tu vehículo',
      action: () => {}
    },
    {
      icon: Waves,
      title: 'Acceso a la Playa',
      description: 'A solo 50 metros de la arena blanca',
      action: () => {}
    },
    {
      icon: Star,
      title: 'Servicio 5 Estrellas',
      description: 'Atención personalizada las 24 horas',
      action: () => {}
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-500/20"></div>
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2880&q=80"
          alt="Vista del hotel frente a la playa"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl mb-6 tracking-wide">
            Bienvenido al paraíso
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Disfruta de la experiencia más relajante frente al mar Caribe
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-4"
              onClick={() => onNavigate('habitaciones')}
            >
              Ver Habitaciones
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/20 backdrop-blur border-white/30 text-white hover:bg-white/30 text-lg px-8 py-4"
              onClick={() => onNavigate('menu')}
            >
              Explorar Menú
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-blue-800 mb-4">
              Nuestros Servicios
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Todo lo que necesitas para unas vacaciones perfectas en un solo lugar
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-0 bg-white/80 backdrop-blur"
                onClick={service.action}
              >
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-blue-800">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-slate-600">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl mb-6">
                Tu escape perfecto te espera
              </h2>
              <p className="text-xl opacity-90 mb-8">
                Con más de 20 años de experiencia en hospitalidad, Hotel Playero 
                se ha convertido en el destino preferido para quienes buscan 
                tranquilidad, confort y la belleza natural del Caribe.
              </p>
              <div className="flex space-x-8">
                <div>
                  <div className="text-3xl mb-2">50+</div>
                  <div className="opacity-80">Habitaciones</div>
                </div>
                <div>
                  <div className="text-3xl mb-2">24/7</div>
                  <div className="opacity-80">Servicio</div>
                </div>
                <div>
                  <div className="text-3xl mb-2">4.9★</div>
                  <div className="opacity-80">Calificación</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                alt="Interior elegante del hotel"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}