import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { MessageCircle, Phone, CheckCircle, Calendar, Users, MapPin } from 'lucide-react';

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

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  room: Room | null;
  isAuthenticated: boolean;
  onLogin: () => void;
}

interface ReservationData {
  checkIn: string;
  checkOut: string;
  guests: number;
  notes: string;
  createAccount: boolean;
  email: string;
  password: string;
  fullName: string;
  phone: string;
}

export default function ReservationModal({ isOpen, onClose, room, isAuthenticated, onLogin }: ReservationModalProps) {
  const [reservationData, setReservationData] = useState<ReservationData>({
    checkIn: '',
    checkOut: '',
    guests: 1,
    notes: '',
    createAccount: false,
    email: '',
    password: '',
    fullName: '',
    phone: ''
  });

  const [showLoginOptions, setShowLoginOptions] = useState(false);
  const [showConfirmationOptions, setShowConfirmationOptions] = useState(false);
  const [reservationSummary, setReservationSummary] = useState<any>(null);

  if (!isOpen || !room) return null;

  const handleInputChange = (field: keyof ReservationData, value: string | number | boolean) => {
    setReservationData(prev => ({ ...prev, [field]: value }));
  };

  const calculateNights = () => {
    if (!reservationData.checkIn || !reservationData.checkOut) return 0;
    const checkIn = new Date(reservationData.checkIn);
    const checkOut = new Date(reservationData.checkOut);
    const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const calculateTotal = () => {
    const nights = calculateNights();
    return nights * room.pricePerNight;
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(price);
  };

  const handleSubmitReservation = async () => {
    try {
      const reservationPayload = {
        roomId: room.id,
        checkIn: reservationData.checkIn,
        checkOut: reservationData.checkOut,
        guests: reservationData.guests,
        notes: reservationData.notes,
        clientData: {
          createAccount: reservationData.createAccount,
          email: reservationData.email,
          phone: reservationData.phone,
          fullName: reservationData.fullName,
          name: reservationData.fullName,
          password: reservationData.password
        }
      };

      console.log('📤 Enviando reservación:', reservationPayload);
      
      const response = await fetch('http://localhost:3001/api/reservations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reservationPayload)
      });

      const result = await response.json();
      
      if (response.ok && result.success) {
        // Configurar datos para la pantalla de confirmación
        setReservationSummary({
          roomNumber: result.data.roomNumber,
          clientName: result.data.clientName,
          checkIn: reservationData.checkIn,
          checkOut: reservationData.checkOut,
          guests: reservationData.guests,
          nights: result.data.nights,
          totalAmount: result.data.totalAmount,
          email: reservationData.email,
          phone: reservationData.phone,
          notes: reservationData.notes
        });
        setShowConfirmationOptions(true);
      } else {
        throw new Error(result.error || 'Error desconocido');
      }
    } catch (error) {
      console.error('❌ Error al crear reservación:', error);
      alert(`Error al procesar la reservación: ${error instanceof Error ? error.message : 'Error desconocido'}. Por favor intenta nuevamente.`);
    }
  };

  const handleWhatsAppConfirmation = () => {
    if (!reservationSummary) return;
    
    const message = encodeURIComponent(
      `🏨 *CONFIRMACIÓN DE RESERVACIÓN - Samaria Beach House*

📋 *Detalles de la Reservación:*
• Habitación: ${reservationSummary.roomNumber}
• Cliente: ${reservationSummary.clientName}
• Check-in: ${new Date(reservationSummary.checkIn).toLocaleDateString('es-ES')}
• Check-out: ${new Date(reservationSummary.checkOut).toLocaleDateString('es-ES')}
• Huéspedes: ${reservationSummary.guests}
• Noches: ${reservationSummary.nights}
• Total: ${formatPrice(reservationSummary.totalAmount)}

📧 Email: ${reservationSummary.email}
📞 Teléfono: ${reservationSummary.phone}
${reservationSummary.notes ? `\n📝 Notas: ${reservationSummary.notes}` : ''}

¡Necesito confirmar esta reservación! 🎉`
    );
    
    window.open(`https://wa.me/573001234567?text=${message}`, '_blank');
    onClose();
  };

  const handlePhoneConfirmation = () => {
    window.open('tel:+573001234567', '_self');
    onClose();
  };

  const resetModal = () => {
    setShowConfirmationOptions(false);
    setShowLoginOptions(false);
    setReservationSummary(null);
    setReservationData({
      checkIn: '',
      checkOut: '',
      guests: 1,
      notes: '',
      createAccount: false,
      email: '',
      password: '',
      fullName: '',
      phone: ''
    });
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <Card className="border-0">
          <CardHeader className="pb-4">
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl font-bold text-gray-900">
                  Reservar Habitación {room.number}
                </CardTitle>
                <CardDescription className="text-gray-600 mt-1">
                  {room.description}
                </CardDescription>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleClose}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </Button>
            </div>
            
            {/* Room Info */}
            <div className="flex flex-wrap gap-2 mt-4">
              <Badge variant="outline">{room.type}</Badge>
              <Badge variant="secondary">Capacidad: {room.capacity} personas</Badge>
              <Badge className="bg-green-600">{formatPrice(room.pricePerNight)}/noche</Badge>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Pantalla de Confirmación */}
            {showConfirmationOptions && reservationSummary ? (
              <div className="text-center space-y-6">
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <div className="flex justify-center mb-4">
                    <CheckCircle className="w-16 h-16 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-800 mb-2">
                    ¡Reservación Procesada!
                  </h3>
                  <p className="text-green-700 mb-4">
                    Tu solicitud de reservación ha sido registrada exitosamente
                  </p>
                </div>

                {/* Resumen de la Reservación */}
                <div className="bg-gray-50 rounded-lg p-6 text-left">
                  <h4 className="font-bold text-gray-800 mb-4 flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    Resumen de tu Reservación
                  </h4>
                  
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Habitación:</span>
                      <span className="font-medium">{reservationSummary.roomNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cliente:</span>
                      <span className="font-medium">{reservationSummary.clientName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Check-in:</span>
                      <span className="font-medium">{new Date(reservationSummary.checkIn).toLocaleDateString('es-ES')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Check-out:</span>
                      <span className="font-medium">{new Date(reservationSummary.checkOut).toLocaleDateString('es-ES')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Huéspedes:</span>
                      <span className="font-medium">{reservationSummary.guests}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Noches:</span>
                      <span className="font-medium">{reservationSummary.nights}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-gray-800 font-semibold">Total:</span>
                      <span className="font-bold text-blue-600">{formatPrice(reservationSummary.totalAmount)}</span>
                    </div>
                  </div>
                </div>

                {/* Opciones de Confirmación */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-800">
                    ¿Cómo quieres confirmar tu reservación?
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Selecciona tu método preferido para finalizar el proceso de reservación
                  </p>
                  
                  <div className="space-y-3">
                    <Button
                      onClick={handleWhatsAppConfirmation}
                      className="w-full h-16 bg-green-500 hover:bg-green-600 text-white flex items-center justify-center space-x-3"
                    >
                      <MessageCircle className="w-6 h-6" />
                      <div className="text-left">
                        <div className="font-semibold text-lg">Confirmar por WhatsApp</div>
                        <div className="text-sm opacity-90">Respuesta inmediata • +57 300 123 4567</div>
                      </div>
                    </Button>
                    
                    <Button
                      onClick={handlePhoneConfirmation}
                      className="w-full h-16 bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center space-x-3"
                    >
                      <Phone className="w-6 h-6" />
                      <div className="text-left">
                        <div className="font-semibold text-lg">Confirmar por Teléfono</div>
                        <div className="text-sm opacity-90">Llamada directa • +57 300 123 4567</div>
                      </div>
                    </Button>
                  </div>
                  
                  <div className="text-center pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-500 mb-3">
                      💡 <strong>Importante:</strong> Tu reservación está pendiente de confirmación
                    </p>
                    <Button
                      onClick={handleClose}
                      variant="outline"
                      className="text-gray-600"
                    >
                      Cerrar por ahora
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <>
            {/* Fechas de Reservación */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="checkIn" className="text-sm font-medium text-gray-700">
                  Fecha de Check-in
                </Label>
                <Input
                  id="checkIn"
                  type="date"
                  value={reservationData.checkIn}
                  onChange={(e) => handleInputChange('checkIn', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="checkOut" className="text-sm font-medium text-gray-700">
                  Fecha de Check-out
                </Label>
                <Input
                  id="checkOut"
                  type="date"
                  value={reservationData.checkOut}
                  onChange={(e) => handleInputChange('checkOut', e.target.value)}
                  min={reservationData.checkIn || new Date().toISOString().split('T')[0]}
                  className="mt-1"
                />
              </div>
            </div>

            {/* Número de Huéspedes */}
            <div>
              <Label htmlFor="guests" className="text-sm font-medium text-gray-700">
                Número de Huéspedes
              </Label>
              <Input
                id="guests"
                type="number"
                min="1"
                max={room.capacity}
                value={reservationData.guests}
                onChange={(e) => handleInputChange('guests', parseInt(e.target.value) || 1)}
                className="mt-1"
              />
            </div>

            {/* Notas Adicionales */}
            <div>
              <Label htmlFor="notes" className="text-sm font-medium text-gray-700">
                Notas Adicionales (Opcional)
              </Label>
              <Textarea
                id="notes"
                placeholder="Solicitudes especiales, alergias, preferencias, etc."
                value={reservationData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                className="mt-1"
                rows={3}
              />
            </div>

            {/* Resumen de Precio */}
            {calculateNights() > 0 && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Resumen de Reservación</h3>
                <div className="flex justify-between text-sm">
                  <span>Noches: {calculateNights()}</span>
                  <span>{formatPrice(room.pricePerNight)} x {calculateNights()}</span>
                </div>
                <div className="flex justify-between font-bold text-lg mt-2 pt-2 border-t">
                  <span>Total:</span>
                  <span className="text-blue-600">{formatPrice(calculateTotal())}</span>
                </div>
              </div>
            )}

            {/* Sección de Login/Registro */}
            {!isAuthenticated && (
              <div className="border-t pt-4">
                <h3 className="font-semibold text-gray-900 mb-3">Opciones de Usuario</h3>
                
                {!showLoginOptions ? (
                  <div className="space-y-3">
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => setShowLoginOptions(true)}
                    >
                      👤 Ya tengo una cuenta - Iniciar Sesión
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => {
                        setShowLoginOptions(true);
                        handleInputChange('createAccount', true);
                      }}
                    >
                      ✨ Crear nueva cuenta
                    </Button>
                    <div className="text-center">
                      <span className="text-sm text-gray-500">o</span>
                    </div>
                    <Button 
                      variant="secondary" 
                      className="w-full"
                    >
                      🎯 Continuar como invitado
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {reservationData.createAccount ? (
                      <>
                        <h4 className="font-medium text-gray-800">Crear Nueva Cuenta</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div>
                            <Label htmlFor="fullName" className="text-sm font-medium text-gray-700">
                              Nombre Completo
                            </Label>
                            <Input
                              id="fullName"
                              value={reservationData.fullName}
                              onChange={(e) => handleInputChange('fullName', e.target.value)}
                              placeholder="Juan Pérez"
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label htmlFor="phone" className="text-sm font-medium text-gray-700">
                              Teléfono
                            </Label>
                            <Input
                              id="phone"
                              value={reservationData.phone}
                              onChange={(e) => handleInputChange('phone', e.target.value)}
                              placeholder="+52 555 123 4567"
                              className="mt-1"
                            />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                            Correo Electrónico
                          </Label>
                          <Input
                            id="email"
                            type="email"
                            value={reservationData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            placeholder="juan@ejemplo.com"
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                            Contraseña
                          </Label>
                          <Input
                            id="password"
                            type="password"
                            value={reservationData.password}
                            onChange={(e) => handleInputChange('password', e.target.value)}
                            placeholder="Mínimo 8 caracteres"
                            className="mt-1"
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <h4 className="font-medium text-gray-800">Iniciar Sesión</h4>
                        <div>
                          <Label htmlFor="loginEmail" className="text-sm font-medium text-gray-700">
                            Correo Electrónico
                          </Label>
                          <Input
                            id="loginEmail"
                            type="email"
                            value={reservationData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            placeholder="tu@ejemplo.com"
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="loginPassword" className="text-sm font-medium text-gray-700">
                            Contraseña
                          </Label>
                          <Input
                            id="loginPassword"
                            type="password"
                            value={reservationData.password}
                            onChange={(e) => handleInputChange('password', e.target.value)}
                            placeholder="Tu contraseña"
                            className="mt-1"
                          />
                        </div>
                      </>
                    )}
                    
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setShowLoginOptions(false)}
                      >
                        ← Volver
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleInputChange('createAccount', !reservationData.createAccount)}
                      >
                        {reservationData.createAccount ? 'Ya tengo cuenta' : 'Crear cuenta'}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}

                {/* Botones de Acción */}
                <div className="flex gap-3 pt-4 border-t">
                  <Button variant="outline" onClick={handleClose} className="flex-1">
                    Cancelar
                  </Button>
                  <Button 
                    onClick={handleSubmitReservation}
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                    disabled={!reservationData.checkIn || !reservationData.checkOut || calculateNights() <= 0}
                  >
                    {isAuthenticated ? 'Confirmar Reservación' : 'Reservar'}
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}