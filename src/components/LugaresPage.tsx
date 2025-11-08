import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { MapPin, Clock, Star, Camera, Utensils, ShoppingBag, TreePine, Waves, Mountain, Phone, Navigation } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';
import { toast } from 'sonner@2.0.3';

interface Place {
  id: string;
  name: string;
  category: 'restaurant' | 'attraction' | 'shopping' | 'nature' | 'beach';
  description: string;
  image: string;
  distance: string;
  duration: string;
  rating: number;
  price: 'Gratis' | '$' | '$$' | '$$$';
  coordinates: { lat: number; lng: number };
  hours: string;
  phone?: string;
  highlights: string[];
}

export function LugaresPage() {
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const places: Place[] = [
    {
      id: '1',
      name: 'Centro Histórico de Cartagena',
      category: 'attraction',
      description: 'Ciudad amurallada declarada Patrimonio de la Humanidad por la UNESCO con arquitectura colonial única.',
      image: 'https://images.unsplash.com/photo-1605874626848-5b9f9f8d3c10?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      distance: '15 km',
      duration: '25 min en carro',
      rating: 4.8,
      price: 'Gratis',
      coordinates: { lat: 10.4236, lng: -75.5378 },
      hours: '24 horas',
      highlights: ['Arquitectura colonial', 'Murallas históricas', 'Plazas principales', 'Museos']
    },
    {
      id: '2',
      name: 'Islas del Rosario',
      category: 'nature',
      description: 'Archipelago de 27 islas con aguas cristalinas, perfectas para snorkel y buceo.',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      distance: '45 min en lancha',
      duration: 'Tour de día completo',
      rating: 4.9,
      price: '$$',
      coordinates: { lat: 10.1667, lng: -75.7500 },
      hours: '8:00 AM - 5:00 PM',
      phone: '+57 300 456 7890',
      highlights: ['Aguas cristalinas', 'Arrecifes de coral', 'Playa Blanca', 'Acuario natural']
    },
    {
      id: '3',
      name: 'Castillo San Felipe de Barajas',
      category: 'attraction',
      description: 'Fortaleza militar más grande construida por España en América, con túneles subterráneos.',
      image: 'https://images.unsplash.com/photo-1571847140471-1d7766e8f940?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      distance: '12 km',
      duration: '20 min en carro',
      rating: 4.7,
      price: '$',
      coordinates: { lat: 10.4225, lng: -75.5416 },
      hours: '8:00 AM - 6:00 PM',
      highlights: ['Arquitectura militar', 'Túneles subterráneos', 'Vistas panorámicas', 'Historia colonial']
    },
    {
      id: '4',
      name: 'Mercado de Bazurto',
      category: 'shopping',
      description: 'Mercado tradicional donde encontrar productos locales, frutas tropicales y artesanías.',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      distance: '8 km',
      duration: '15 min en carro',
      rating: 4.2,
      price: '$',
      coordinates: { lat: 10.4344, lng: -75.5345 },
      hours: '5:00 AM - 6:00 PM',
      highlights: ['Productos locales', 'Frutas tropicales', 'Pescados frescos', 'Artesanías']
    },
    {
      id: '5',
      name: 'Restaurante La Cevichería',
      category: 'restaurant',
      description: 'Famoso restaurante de mariscos frecuentado por Anthony Bourdain, especializado en ceviche.',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      distance: '14 km',
      duration: '22 min en carro',
      rating: 4.6,
      price: '$$',
      coordinates: { lat: 10.4260, lng: -75.5376 },
      hours: '12:00 PM - 10:00 PM',
      phone: '+57 5 664 0147',
      highlights: ['Ceviche de autor', 'Pescados frescos', 'Ambiente local', 'Reconocimiento internacional']
    },
    {
      id: '6',
      name: 'Playa Bocagrande',
      category: 'beach',
      description: 'Playa urbana con hoteles de lujo, restaurantes y vida nocturna vibrante.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      distance: '18 km',
      duration: '30 min en carro',
      rating: 4.3,
      price: 'Gratis',
      coordinates: { lat: 10.4048, lng: -75.5516 },
      hours: '24 horas',
      highlights: ['Playa urbana', 'Hoteles de lujo', 'Restaurantes', 'Vida nocturna']
    },
    {
      id: '7',
      name: 'Volcán del Totumo',
      category: 'nature',
      description: 'Volcán de lodo natural donde puedes bañarte en lodo terapéutico.',
      image: 'https://images.unsplash.com/photo-1586295166813-b5cc5e0d4e36?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      distance: '50 km',
      duration: '1 hora en carro',
      rating: 4.4,
      price: '$',
      coordinates: { lat: 10.7500, lng: -75.2667 },
      hours: '8:00 AM - 5:00 PM',
      highlights: ['Lodo terapéutico', 'Experiencia única', 'Paisajes rurales', 'Relajación natural']
    },
    {
      id: '8',
      name: 'Las Bóvedas',
      category: 'shopping',
      description: 'Galerías de arte y artesanías en antiguas bóvedas coloniales dentro de las murallas.',
      image: 'https://images.unsplash.com/photo-1573052905426-64087f5d5b87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      distance: '15 km',
      duration: '25 min en carro',
      rating: 4.5,
      price: '$$',
      coordinates: { lat: 10.4242, lng: -75.5395 },
      hours: '9:00 AM - 7:00 PM',
      highlights: ['Artesanías locales', 'Arte colombiano', 'Arquitectura colonial', 'Souvenirs únicos']
    }
  ];

  const categories = [
    { id: 'all', label: 'Todos', icon: <MapPin className="w-4 h-4" /> },
    { id: 'restaurant', label: 'Restaurantes', icon: <Utensils className="w-4 h-4" /> },
    { id: 'attraction', label: 'Atracciones', icon: <Camera className="w-4 h-4" /> },
    { id: 'shopping', label: 'Compras', icon: <ShoppingBag className="w-4 h-4" /> },
    { id: 'nature', label: 'Naturaleza', icon: <TreePine className="w-4 h-4" /> },
    { id: 'beach', label: 'Playas', icon: <Waves className="w-4 h-4" /> }
  ];

  const filteredPlaces = activeCategory === 'all' 
    ? places 
    : places.filter(place => place.category === activeCategory);

  const getCategoryIcon = (category: Place['category']) => {
    switch (category) {
      case 'restaurant': return <Utensils className="w-4 h-4" />;
      case 'attraction': return <Camera className="w-4 h-4" />;
      case 'shopping': return <ShoppingBag className="w-4 h-4" />;
      case 'nature': return <TreePine className="w-4 h-4" />;
      case 'beach': return <Waves className="w-4 h-4" />;
      default: return <MapPin className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (category: Place['category']) => {
    switch (category) {
      case 'restaurant': return 'bg-red-100 text-red-700';
      case 'attraction': return 'bg-blue-100 text-blue-700';
      case 'shopping': return 'bg-purple-100 text-purple-700';
      case 'nature': return 'bg-green-100 text-green-700';
      case 'beach': return 'bg-cyan-100 text-cyan-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const handleGetDirections = (place: Place) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${place.coordinates.lat},${place.coordinates.lng}&travelmode=driving`;
    window.open(url, '_blank');
    toast.success(`Abriendo direcciones para ${place.name}`);
  };

  const handleCall = (phone: string) => {
    window.open(`tel:${phone}`, '_self');
    toast.success('Iniciando llamada...');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-6 mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mr-3">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <Badge className="bg-amber-100 text-amber-700 px-3 py-1">
              EXCLUSIVO PARA MIEMBROS
            </Badge>
          </div>
          <h1 className="text-5xl tracking-wide text-gray-800 mb-6">
            Lugares que Visitar
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubre los mejores destinos cerca de Hotel Playa Dorada con nuestras recomendaciones exclusivas
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-8"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:text-amber-600 hover:bg-amber-50 border border-gray-200'
              }`}
            >
              {category.icon}
              <span className="text-sm tracking-wide">{category.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Places Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPlaces.map((place, index) => (
            <motion.div
              key={place.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer">
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={place.image}
                    alt={place.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 flex space-x-2">
                    <Badge className={getCategoryColor(place.category)}>
                      {getCategoryIcon(place.category)}
                      <span className="ml-1 capitalize">{place.category === 'restaurant' ? 'Restaurante' : place.category === 'attraction' ? 'Atracción' : place.category === 'shopping' ? 'Compras' : place.category === 'nature' ? 'Naturaleza' : 'Playa'}</span>
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-white/90">
                      {place.price}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 flex items-center space-x-1 bg-black/50 rounded-full px-2 py-1">
                    <Star className="w-3 h-3 text-yellow-400 fill-current" />
                    <span className="text-white text-sm">{place.rating}</span>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-gray-800 text-lg">{place.name}</CardTitle>
                  <CardDescription className="flex items-center text-gray-500">
                    <MapPin className="w-4 h-4 mr-1" />
                    {place.distance} • {place.duration}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {place.description}
                  </p>
                  
                  <div className="flex items-center text-gray-500 text-sm">
                    <Clock className="w-4 h-4 mr-1" />
                    {place.hours}
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-sm text-gray-600 mb-2">Destacado:</div>
                    <div className="flex flex-wrap gap-1">
                      {place.highlights.slice(0, 3).map((highlight, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex space-x-2 pt-4">
                    <Button
                      onClick={() => handleGetDirections(place)}
                      className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white"
                      size="sm"
                    >
                      <Navigation className="w-4 h-4 mr-1" />
                      Direcciones
                    </Button>
                    {place.phone && (
                      <Button
                        onClick={() => handleCall(place.phone!)}
                        variant="outline"
                        size="sm"
                        className="flex-1"
                      >
                        <Phone className="w-4 h-4 mr-1" />
                        Llamar
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Interactive Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16"
        >
          <Card className="overflow-hidden">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-gray-800 mb-2">
                Mapa Interactivo
              </CardTitle>
              <CardDescription>
                Visualiza todos los lugares recomendados en el mapa
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="h-96 bg-gradient-to-br from-green-100 to-blue-100 relative flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl text-gray-800 mb-2">Mapa Interactivo</h3>
                  <p className="text-gray-600 mb-4 max-w-md">
                    Aquí se mostraría un mapa interactivo con todos los lugares recomendados y sus ubicaciones exactas.
                  </p>
                  <Button 
                    onClick={() => toast.info('Mapa interactivo próximamente disponible')}
                    className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600"
                  >
                    Ver Mapa Completo
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Travel Tips */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-8 text-white"
        >
          <h2 className="text-2xl tracking-wide mb-6 text-center">
            Consejos de Viaje
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-3">🚗</div>
              <h3 className="text-lg mb-2">Transporte</h3>
              <p className="text-sm opacity-90">
                El hotel ofrece servicio de transporte a algunos destinos. Consulta en recepción.
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">💰</div>
              <h3 className="text-lg mb-2">Moneda</h3>
              <p className="text-sm opacity-90">
                Se acepta pesos colombianos y dólares americanos en la mayoría de lugares.
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">🌤️</div>
              <h3 className="text-lg mb-2">Clima</h3>
              <p className="text-sm opacity-90">
                Lleva protector solar y ropa ligera. El clima es cálido todo el año.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}