import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { MenuItem } from '../types';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Clock, DollarSign, Star } from 'lucide-react';

export function MenuPage() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  useEffect(() => {
    const mockMenuItems: MenuItem[] = [
      // Comidas
      {
        id: '1',
        name: 'Paella de Mariscos',
        category: 'Comidas',
        price: 28,
        description: 'Tradicional paella española con mariscos frescos del Caribe, azafrán y arroz bomba.',
        imageUrl: 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        available: true
      },
      {
        id: '2',
        name: 'Pescado a la Plancha',
        category: 'Comidas',
        price: 22,
        description: 'Filete de pescado fresco del día, grillado con hierbas locales y vegetales de temporada.',
        imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        available: true
      },
      {
        id: '3',
        name: 'Ceviche de Camarones',
        category: 'Comidas',
        price: 18,
        description: 'Camarones frescos marinados en limón con cebolla morada, cilantro y ají amarillo.',
        imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        available: true
      },
      {
        id: '4',
        name: 'Pollo al Coco',
        category: 'Comidas',
        price: 20,
        description: 'Pechuga de pollo en salsa de coco con plátano dulce y arroz con coco.',
        imageUrl: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        available: false
      },
      {
        id: '5',
        name: 'Hamburguesa Playera',
        category: 'Comidas',
        price: 16,
        description: 'Carne de res, queso, aguacate, tomate y salsa especial de la casa en pan brioche.',
        imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        available: true
      },
      
      // Bebidas
      {
        id: '6',
        name: 'Mojito Tradicional',
        category: 'Bebidas',
        price: 12,
        description: 'Ron blanco, menta fresca, limón, azúcar y agua con gas.',
        imageUrl: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        available: true
      },
      {
        id: '7',
        name: 'Piña Colada',
        category: 'Bebidas',
        price: 14,
        description: 'Piña natural, coco cremoso y ron dorado, servida con hielo.',
        imageUrl: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        available: true
      },
      {
        id: '8',
        name: 'Agua de Coco Natural',
        category: 'Bebidas',
        price: 8,
        description: 'Agua de coco fresca servida directamente del coco.',
        imageUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        available: true
      },
      {
        id: '9',
        name: 'Limonada de Panela',
        category: 'Bebidas',
        price: 6,
        description: 'Limón fresco con panela natural y hierbas aromáticas.',
        imageUrl: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        available: true
      },
      {
        id: '10',
        name: 'Cerveza Artesanal',
        category: 'Bebidas',
        price: 10,
        description: 'Cerveza local artesanal bien fría, perfecta para el clima tropical.',
        imageUrl: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        available: true
      },
      
      // Postres
      {
        id: '11',
        name: 'Tres Leches Tropical',
        category: 'Postres',
        price: 10,
        description: 'Bizcocho húmedo con tres leches, coco rallado y frutas tropicales.',
        imageUrl: 'https://images.unsplash.com/photo-1563379091-20071ead711b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        available: true
      },
      {
        id: '12',
        name: 'Flan de Coco',
        category: 'Postres',
        price: 8,
        description: 'Flan cremoso con coco natural y caramelo casero.',
        imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        available: true
      },
      {
        id: '13',
        name: 'Helado de Maracuyá',
        category: 'Postres',
        price: 7,
        description: 'Helado artesanal de maracuyá fresco con galleta de coco.',
        imageUrl: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        available: true
      }
    ];

    setMenuItems(mockMenuItems);
  }, []);

  const categories = ['Comidas', 'Bebidas', 'Postres'] as const;

  const getItemsByCategory = (category: MenuItem['category']) => {
    return menuItems.filter(item => item.category === category);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-8" style={{ paddingTop: '100px' }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl text-blue-800 mb-4">
            Nuestro Menú
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Disfruta de la mejor gastronomía caribeña con ingredientes frescos y sabores auténticos
          </p>
        </div>

        <Tabs defaultValue="Comidas" className="space-y-8">
          <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category}>
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category} value={category}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {getItemsByCategory(category).map((item) => (
                  <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-all duration-300 group">
                    <div className="relative">
                      <ImageWithFallback
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge variant={item.available ? "default" : "destructive"}>
                          {item.available ? 'Disponible' : 'Agotado'}
                        </Badge>
                      </div>
                      <div className="absolute top-4 right-4">
                        <div className="bg-white/90 backdrop-blur px-3 py-1 rounded-full">
                          <div className="flex items-center space-x-1">
                            <DollarSign className="w-4 h-4 text-green-600" />
                            <span className="text-lg text-green-600">
                              {item.price}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <CardHeader>
                      <CardTitle className="text-blue-800 flex items-center justify-between">
                        {item.name}
                        {item.category === 'Comidas' && (
                          <div className="flex items-center">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="text-sm text-slate-500 ml-1">4.8</span>
                          </div>
                        )}
                      </CardTitle>
                    </CardHeader>
                    
                    <CardContent>
                      <CardDescription className="text-slate-600 leading-relaxed">
                        {item.description}
                      </CardDescription>
                      
                      <div className="flex items-center justify-between mt-4">
                        <Badge variant="outline" className="text-slate-500">
                          {item.category}
                        </Badge>
                        {item.category === 'Comidas' && (
                          <div className="flex items-center text-slate-500 text-sm">
                            <Clock className="w-4 h-4 mr-1" />
                            15-20 min
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Special Offers Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl mb-4">
            🎉 Ofertas Especiales
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/20 backdrop-blur rounded-lg p-6">
              <h3 className="text-xl mb-2">Happy Hour</h3>
              <p className="opacity-90">
                2x1 en cócteles de 4:00 PM a 6:00 PM todos los días
              </p>
            </div>
            <div className="bg-white/20 backdrop-blur rounded-lg p-6">
              <h3 className="text-xl mb-2">Menú del Chef</h3>
              <p className="opacity-90">
                Entrada + Plato fuerte + Postre por solo $35
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}