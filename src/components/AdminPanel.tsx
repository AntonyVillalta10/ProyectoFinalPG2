import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { DollarSign, Calendar, Bed, Users, RefreshCw } from 'lucide-react';

const API_BASE_URL = 'http://localhost:3001/api';

interface RoomData {
  id: string;
  number: string;
  type: string;
  capacity: number;
  pricePerNight: number;
  status: string;
  location: string;
  description: string;
  isOccupied: boolean;
}

export function AdminPanel() {
  const [rooms, setRooms] = useState<RoomData[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  // Función para cargar habitaciones desde la API
  const fetchRooms = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/rooms`);
      const result = await response.json();
      
      if (result.success) {
        const roomsData: RoomData[] = result.data.map((room: any) => ({
          id: room.id,
          number: room.number,
          type: room.type,
          capacity: room.capacity,
          pricePerNight: room.pricePerNight || 1200,
          status: room.status,
          location: room.location,
          description: room.description,
          isOccupied: room.isOccupied
        }));
        setRooms(roomsData);
      }
    } catch (error) {
      console.error('Error al cargar habitaciones:', error);
    }
    setLoading(false);
  };

  // Función para actualizar el estado de una habitación
  const updateRoomStatus = async (roomId: string, newStatus: string) => {
    setUpdating(roomId);
    try {
      const response = await fetch(`${API_BASE_URL}/rooms/${roomId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const result = await response.json();
      
      if (result.success) {
        // Actualizar el estado local inmediatamente
        setRooms(prevRooms => 
          prevRooms.map(room => 
            room.id === roomId 
              ? { ...room, status: newStatus, isOccupied: newStatus === 'Ocupada' }
              : room
          )
        );
        alert('Estado de habitación actualizado exitosamente');
      } else {
        alert('Error al actualizar el estado de la habitación');
      }
    } catch (error) {
      console.error('Error al actualizar habitación:', error);
      alert('Error de conexión al actualizar la habitación');
    } finally {
      setUpdating(null);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const occupiedRooms = rooms.filter(room => room.status === 'Ocupada').length;
  const availableRooms = rooms.filter(room => room.status === 'Disponible').length;
  const cleaningRooms = rooms.filter(room => room.status === 'Limpieza').length;
  const maintenanceRooms = rooms.filter(room => room.status === 'Mantenimiento').length;
  const occupancyRate = rooms.length > 0 ? ((occupiedRooms / rooms.length) * 100).toFixed(1) : '0';

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'Disponible': return 'default';
      case 'Ocupada': return 'destructive';
      case 'Limpieza': return 'secondary';
      case 'Mantenimiento': return 'outline';
      default: return 'outline';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Disponible': return 'text-green-600';
      case 'Ocupada': return 'text-red-600';
      case 'Limpieza': return 'text-yellow-600';
      case 'Mantenimiento': return 'text-orange-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-8" style={{ paddingTop: '100px' }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl text-blue-800 mb-2">
                Panel Administrativo
              </h1>
              <p className="text-slate-600">
                Gestiona las operaciones del hotel desde un solo lugar
              </p>
            </div>
            <Button onClick={fetchRooms} disabled={loading} className="bg-blue-600 hover:bg-blue-700">
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Actualizar
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm text-muted-foreground">
                Ocupación Total
              </CardTitle>
              <Bed className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl text-blue-600">{occupancyRate}%</div>
              <p className="text-xs text-muted-foreground">
                {occupiedRooms} de {rooms.length} habitaciones ocupadas
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm text-muted-foreground">
                Habitaciones Disponibles
              </CardTitle>
              <Users className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl text-green-600">{availableRooms}</div>
              <p className="text-xs text-muted-foreground">
                Listas para check-in
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm text-muted-foreground">
                En Limpieza
              </CardTitle>
              <Calendar className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl text-yellow-600">{cleaningRooms}</div>
              <p className="text-xs text-muted-foreground">
                Siendo preparadas
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm text-muted-foreground">
                Mantenimiento
              </CardTitle>
              <DollarSign className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl text-orange-600">{maintenanceRooms}</div>
              <p className="text-xs text-muted-foreground">
                Fuera de servicio
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="rooms" className="space-y-6">
          <TabsList className="grid w-full grid-cols-1">
            <TabsTrigger value="rooms">Gestión de Habitaciones</TabsTrigger>
          </TabsList>

          <TabsContent value="rooms" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bed className="w-5 h-5 mr-2" />
                  Estado de Habitaciones en Tiempo Real
                </CardTitle>
                <CardDescription>
                  Cambia el estado de las habitaciones y se reflejará inmediatamente en la página de "Nuestras Habitaciones"
                </CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="flex justify-center py-8">
                    <div className="text-gray-500">Cargando habitaciones...</div>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Habitación</TableHead>
                        <TableHead>Tipo</TableHead>
                        <TableHead>Capacidad</TableHead>
                        <TableHead>Precio/Noche</TableHead>
                        <TableHead>Ubicación</TableHead>
                        <TableHead>Estado Actual</TableHead>
                        <TableHead>Cambiar Estado</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {rooms.map((room) => (
                        <TableRow key={room.id}>
                          <TableCell className="font-medium">#{room.number}</TableCell>
                          <TableCell>
                            <Badge variant={
                              room.type === 'Premium' ? 'default' : 
                              room.type === 'VIP' ? 'secondary' : 'outline'
                            }>
                              {room.type}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center">
                              <Users className="w-4 h-4 mr-1" />
                              {room.capacity}
                            </div>
                          </TableCell>
                          <TableCell>${room.pricePerNight}</TableCell>
                          <TableCell className="text-sm text-slate-600">{room.location}</TableCell>
                          <TableCell>
                            <Badge variant={getStatusBadgeVariant(room.status)}>
                              {room.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Select
                              value={room.status}
                              onValueChange={(newStatus) => updateRoomStatus(room.id, newStatus)}
                              disabled={updating === room.id}
                            >
                              <SelectTrigger className="w-40">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Disponible">
                                  <span className="flex items-center">
                                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                                    Disponible
                                  </span>
                                </SelectItem>
                                <SelectItem value="Ocupada">
                                  <span className="flex items-center">
                                    <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                                    Ocupada
                                  </span>
                                </SelectItem>
                                <SelectItem value="Limpieza">
                                  <span className="flex items-center">
                                    <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                                    Limpieza
                                  </span>
                                </SelectItem>
                                <SelectItem value="Mantenimiento">
                                  <span className="flex items-center">
                                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                                    Mantenimiento
                                  </span>
                                </SelectItem>
                              </SelectContent>
                            </Select>
                            {updating === room.id && (
                              <div className="text-xs text-blue-600 mt-1">
                                Actualizando...
                              </div>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}