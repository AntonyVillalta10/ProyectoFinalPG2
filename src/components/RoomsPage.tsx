import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import ReservationModal from './ReservationModal';
import { useAuth } from '../contexts/AuthContext';

interface Room {
  id: string;
  number: string;
  type: string;
  capacity: number;
  pricePerNight: number;
  amenities: string[];
  isOccupied: boolean;
  status?: string;
  imageUrl: string;
  description: string;
}

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [apiConnected, setApiConnected] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isReservationModalOpen, setIsReservationModalOpen] = useState(false);
  
  const { user, login } = useAuth();
  const isAuthenticated = !!user;

  // Helper function to get images based on room type
  const getImageForRoomType = (type: string) => {
    const imageMap: { [key: string]: string } = {
      'Básica': 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      'STANDARD': 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1474&q=80',
      'PREMIUM': 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    };
    return imageMap[type] || imageMap['STANDARD'];
  };

  // Fetch rooms from API
  const fetchRooms = async () => {
    try {
      console.log('🔄 Fetching rooms from API...');
      const response = await fetch('http://localhost:3001/api/rooms');
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          console.log('✅ API connected! Rooms fetched:', data.data.length);
          const apiRooms = data.data.map((room: any) => ({
            id: room.id,
            number: room.number,
            type: room.type,
            capacity: room.capacity,
            pricePerNight: room.pricePerNight,
            amenities: room.amenities || [],
            isOccupied: room.isOccupied,
            status: room.status,
            imageUrl: getImageForRoomType(room.type),
            description: `Habitación ${room.type.toLowerCase()} con capacidad para ${room.capacity} personas.`
          }));

          // Agregar habitaciones adicionales de ejemplo para mostrar más variedad
          const additionalRooms: Room[] = [
            {
              id: '103',
              number: '103',
              type: 'STANDARD',
              capacity: 2,
              pricePerNight: 1200,
              amenities: ['WiFi', 'TV', 'Aire Acondicionado'],
              isOccupied: false,
              status: 'Disponible',
              imageUrl: getImageForRoomType('STANDARD'),
              description: 'Habitación estándar con vista al jardín y todas las comodidades básicas.'
            },
            {
              id: '201',
              number: '201',
              type: 'PREMIUM',
              capacity: 3,
              pricePerNight: 1800,
              amenities: ['WiFi', 'TV', 'Aire Acondicionado', 'Minibar', 'Balcón'],
              isOccupied: false,
              status: 'Disponible',
              imageUrl: getImageForRoomType('PREMIUM'),
              description: 'Habitación premium con balcón y vista panorámica al mar.'
            },
            {
              id: '202',
              number: '202',
              type: 'Básica',
              capacity: 2,
              pricePerNight: 900,
              amenities: ['WiFi', 'TV'],
              isOccupied: true,
              status: 'Ocupada',
              imageUrl: getImageForRoomType('Básica'),
              description: 'Habitación básica perfecta para estancias cortas y económicas.'
            },
            {
              id: '301',
              number: '301',
              type: 'PREMIUM',
              capacity: 4,
              pricePerNight: 2500,
              amenities: ['WiFi', 'TV', 'Aire Acondicionado', 'Minibar', 'Jacuzzi', 'Vista al mar', 'Sala de estar'],
              isOccupied: false,
              status: 'Disponible',
              imageUrl: getImageForRoomType('PREMIUM'),
              description: 'Suite premium con jacuzzi, sala de estar y vista espectacular al océano.'
            },
            {
              id: '302',
              number: '302',
              type: 'STANDARD',
              capacity: 3,
              pricePerNight: 1400,
              amenities: ['WiFi', 'TV', 'Aire Acondicionado', 'Minibar'],
              isOccupied: false,
              status: 'Disponible',
              imageUrl: getImageForRoomType('STANDARD'),
              description: 'Habitación estándar amplia con capacidad para tres personas.'
            }
          ];

          const allRooms = [...apiRooms, ...additionalRooms];
          setRooms(allRooms);
          setApiConnected(true);
        }
      } else {
        console.error('❌ API Error:', response.statusText);
        loadMockData();
      }
    } catch (error) {
      console.error('❌ Connection Error:', error);
      loadMockData();
    } finally {
      setIsLoading(false);
    }
  };

  // Fallback mock data
  const loadMockData = () => {
    console.log('📝 Using mock data');
    const mockRooms: Room[] = [
      {
        id: '1',
        number: '101',
        type: 'STANDARD',
        capacity: 2,
        pricePerNight: 120,
        amenities: ['WiFi', 'TV', 'Aire Acondicionado'],
        isOccupied: false,
        imageUrl: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        description: 'Habitación estándar cómoda con todas las amenidades básicas para una estancia agradable.'
      },
      {
        id: '2',
        number: '102',
        type: 'PREMIUM',
        capacity: 3,
        pricePerNight: 180,
        amenities: ['WiFi', 'TV', 'Aire Acondicionado', 'Minibar'],
        isOccupied: true,
        imageUrl: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        description: 'Habitación premium con amenidades adicionales para mayor comodidad.'
      }
    ];
    setRooms(mockRooms);
    setApiConnected(false);
  };

  useEffect(() => {
    fetchRooms();

    // Set up real-time polling every 5 seconds for demonstration
    const interval = setInterval(() => {
      fetchRooms();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getRoomStatusBadge = (room: Room) => {
    if (room.isOccupied || room.status === 'Ocupada') {
      return <Badge variant="destructive">Ocupada</Badge>;
    }
    return <Badge variant="default" className="bg-green-600">Disponible</Badge>;
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(price);
  };

  const handleReserveRoom = (room: Room) => {
    setSelectedRoom(room);
    setIsReservationModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsReservationModalOpen(false);
    setSelectedRoom(null);
  };

  const handleLogin = () => {
    // Esta función se puede expandir para manejar el login desde el modal
    // Por ahora simplemente cerramos el modal
    handleCloseModal();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100" style={{ paddingTop: '80px' }}>
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Cargando habitaciones...</h1>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100" style={{ paddingTop: '80px' }}>
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Nuestras Habitaciones</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubre el confort y la elegancia en cada una de nuestras habitaciones. 
            Espacios diseñados para tu descanso y comodidad.
          </p>
          
          {/* API Status Indicator */}
          <div className="mt-4 flex justify-center">
            <Badge 
              variant={apiConnected ? "default" : "secondary"} 
              className={apiConnected ? "bg-green-600" : "bg-orange-500"}
            >
              {apiConnected ? "🟢 Conectado al Backend" : "🟡 Usando datos de prueba"}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <Card key={room.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="aspect-video overflow-hidden">
                <img
                  src={room.imageUrl}
                  alt={`Habitación ${room.number}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-xl font-semibold">
                    Habitación {room.number}
                  </CardTitle>
                  {getRoomStatusBadge(room)}
                </div>
                <CardDescription className="text-gray-600">
                  {room.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">Tipo:</span>
                    <Badge variant="outline">{room.type}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">Capacidad:</span>
                    <span className="text-sm">{room.capacity} personas</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">Precio por noche:</span>
                    <span className="text-lg font-bold text-blue-600">{formatPrice(room.pricePerNight)}</span>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-700 mb-2 block">Amenidades:</span>
                    <div className="flex flex-wrap gap-1">
                      {room.amenities.map((amenity, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full" 
                  variant={room.isOccupied || room.status === 'Ocupada' ? "secondary" : "default"}
                  disabled={room.isOccupied || room.status === 'Ocupada'}
                  onClick={() => handleReserveRoom(room)}
                >
                  {room.isOccupied || room.status === 'Ocupada' ? 'No Disponible' : 'Reservar Ahora'}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Real-time update indicator */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            📡 Los datos se actualizan automáticamente cada 5 segundos
          </p>
        </div>
      </div>
      
      {/* Reservation Modal */}
      <ReservationModal
        isOpen={isReservationModalOpen}
        onClose={handleCloseModal}
        room={selectedRoom}
        isAuthenticated={isAuthenticated}
        onLogin={handleLogin}
      />
    </div>
  );
}