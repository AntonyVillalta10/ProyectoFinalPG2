import React, { useState, useEffect } from "react";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { ModernHeader } from "./components/ModernHeader";
import { ModernHomePage } from "./components/ModernHomePage";
import RoomsPage from "./components/RoomsPage";
import { MenuPage } from "./components/MenuPage";
import { LugaresPage } from "./components/LugaresPage";
import { AdminPanel } from "./components/AdminPanel";
import { ModernAuthForm } from "./components/ModernAuthForm";
import { ChatWindow } from "./components/ChatWindow";
import { Button } from "./components/ui/button";
import {
  MessageSquare,
  Phone,
  MessageCircle,
} from "lucide-react";
import { Toaster } from "./components/ui/sonner";
import { motion } from "motion/react";
import { toast } from "sonner@2.0.3";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";

// Move page components outside of AppContent to prevent re-rendering
const ActividadesPage = ({
  onOpenChat,
}: {
  onOpenChat: () => void;
}) => (
  <div className="min-h-screen bg-gradient-to-b from-purple-50 to-pink-50 py-20">
    <div className="max-w-7xl mx-auto px-6 mt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl tracking-wide text-gray-800 mb-6">
          Actividades
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Descubre experiencias únicas diseñadas para crear
          recuerdos inolvidables
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          {
            id: "snorkel",
            title: "Snorkel y Buceo",
            description:
              "Explora los arrecifes de coral y la vida marina",
            image:
              "https://images.unsplash.com/photo-1530549387789-4c1017266635?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            duration: "2-3 horas",
            difficulty: "Principiante",
          },
          {
            id: "kayak",
            title: "Kayak al Atardecer",
            description:
              "Navega por aguas cristalinas mientras el sol se pone",
            image:
              "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            duration: "1.5 horas",
            difficulty: "Fácil",
          },
          {
            id: "yoga",
            title: "Yoga en la Playa",
            description:
              "Conecta cuerpo y mente con el sonido del mar",
            image:
              "https://images.unsplash.com/photo-1506629905607-b5f3b2c2a4e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            duration: "1 hora",
            difficulty: "Todos los niveles",
          },
          {
            id: "excursion",
            title: "Excursión en Barco",
            description:
              "Descubre calas escondidas y playas vírgenes",
            image:
              "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            duration: "4 horas",
            difficulty: "Fácil",
          },
          {
            id: "senderismo",
            title: "Senderismo Ecológico",
            description:
              "Camina por senderos naturales y observa la fauna local",
            image:
              "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            duration: "3 horas",
            difficulty: "Moderado",
          },
          {
            id: "surf",
            title: "Clases de Surf",
            description:
              "Aprende a surfear con instructores profesionales",
            image:
              "https://images.unsplash.com/photo-1502680390469-be75c86b636f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            duration: "2 horas",
            difficulty: "Principiante a Avanzado",
          },
        ].map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
          >
            <div className="relative h-48 overflow-hidden">
              <ImageWithFallback
                src={activity.image}
                alt={activity.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded-full text-sm">
                {activity.duration}
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl tracking-wide text-gray-800 mb-2">
                {activity.title}
              </h3>
              <p className="text-gray-600 mb-4">
                {activity.description}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
                  {activity.difficulty}
                </span>
                <Button
                  onClick={onOpenChat}
                  className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600"
                >
                  Consultar
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

const EventosPage = ({
  onOpenChat,
}: {
  onOpenChat: () => void;
}) => (
  <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-20">
    <div className="max-w-7xl mx-auto px-6 mt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl tracking-wide text-gray-800 mb-6">
          Eventos Especiales
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Celebra momentos únicos en el escenario perfecto
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {[
          {
            id: "bodas",
            title: "Bodas en la Playa",
            description:
              "Celebra el día más importante de tu vida con una ceremonia inolvidable frente al mar",
            features: [
              "Ceremonia personalizada",
              "Fotografía profesional",
              "Recepción en terraza",
              "Menú degustación",
            ],
            image:
              "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          },
          {
            id: "corporativos",
            title: "Eventos Corporativos",
            description:
              "Espacios únicos para conferencias, retiros empresariales y celebraciones corporativas",
            features: [
              "Salas de conferencias",
              "Equipos audiovisuales",
              "Catering personalizado",
              "Actividades de team building",
            ],
            image:
              "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          },
          {
            id: "privadas",
            title: "Celebraciones Privadas",
            description:
              "Aniversarios, cumpleaños y reuniones familiares en un ambiente exclusivo",
            features: [
              "Decoración temática",
              "Entretenimiento en vivo",
              "Menús especializados",
              "Servicio personalizado",
            ],
            image:
              "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          },
          {
            id: "bienestar",
            title: "Retiros de Bienestar",
            description:
              "Programas de wellness y relajación para reconectar contigo mismo",
            features: [
              "Sesiones de yoga",
              "Tratamientos de spa",
              "Alimentación saludable",
              "Meditación grupal",
            ],
            image:
              "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          },
        ].map((event, index) => (
          <motion.div
            key={event.id}
            initial={{
              opacity: 0,
              x: index % 2 === 0 ? -30 : 30,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            <div className="h-64 overflow-hidden">
              <ImageWithFallback
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8">
              <h3 className="text-2xl tracking-wide text-gray-800 mb-4">
                {event.title}
              </h3>
              <p className="text-gray-600 mb-6">
                {event.description}
              </p>
              <ul className="space-y-2 mb-6">
                {event.features.map((feature, i) => (
                  <li
                    key={`${event.id}-feature-${i}`}
                    className="flex items-center text-gray-600"
                  >
                    <span className="w-2 h-2 bg-amber-400 rounded-full mr-3"></span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                onClick={onOpenChat}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600"
              >
                Consultar Disponibilidad
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

const ContactPage = ({
  onOpenChat,
}: {
  onOpenChat: () => void;
}) => (
  <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-20">
    <div className="max-w-7xl mx-auto px-6 mt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl tracking-wide text-gray-800 mb-6">
          Contacto
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Estamos aquí para hacer realidad la experiencia de tus
          sueños
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="bg-white rounded-2xl shadow-lg p-8 h-full">
            <h2 className="text-2xl tracking-wide text-gray-800 mb-8">
              Información de Contacto
            </h2>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">📍</span>
                </div>
                <div>
                  <h3 className="text-lg text-gray-800 mb-1">
                    Ubicación
                  </h3>
                  <p className="text-gray-600">
                    Av. Playa Dorada #123
                    <br />
                    Cartagena, Colombia
                    <br />
                    Código Postal: 130001
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">📞</span>
                </div>
                <div>
                  <h3 className="text-lg text-gray-800 mb-1">
                    Teléfono
                  </h3>
                  <p className="text-gray-600">
                    +57 (5) 123-4567
                    <br />
                    WhatsApp: +57 300 123 4567
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">📧</span>
                </div>
                <div>
                  <h3 className="text-lg text-gray-800 mb-1">
                    Email
                  </h3>
                  <p className="text-gray-600">
                    info@samariabeachhouse.com
                    <br />
                    reservas@samariabeachhouse.com
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">🕒</span>
                </div>
                <div>
                  <h3 className="text-lg text-gray-800 mb-1">
                    Horarios
                  </h3>
                  <div className="text-gray-600 space-y-1">
                    <p>Recepción: 24 horas</p>
                    <p>Restaurante: 6:00 AM - 11:00 PM</p>
                    <p>Bar: 2:00 PM - 12:00 AM</p>
                    <p>
                      Check-in: 3:00 PM | Check-out: 11:00 AM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl p-8 text-white"
        >
          <h2 className="text-2xl tracking-wide mb-6">
            ¿Necesitas ayuda inmediata?
          </h2>
          <p className="mb-8 opacity-90">
            Nuestro equipo está disponible las 24 horas para
            asistirte con cualquier consulta o solicitud
            especial.
          </p>

          <div className="space-y-4">
            <Button
              onClick={onOpenChat}
              className="w-full bg-white text-orange-600 hover:bg-gray-50 h-12"
            >
              <MessageSquare className="w-5 h-5 mr-2" />
              Iniciar Chat en Vivo
            </Button>

            <Button
              onClick={() =>
                window.open("tel:+573001234567", "_self")
              }
              variant="outline"
              className="w-full border-white/30 text-white hover:bg-white/10 h-12"
            >
              <Phone className="w-5 h-5 mr-2" />
              Llamar Ahora
            </Button>

            <Button
              onClick={() => {
                const message = encodeURIComponent(
                  "¡Hola! Me gustaría obtener información sobre Samaria Beach House",
                );
                window.open(
                  `https://wa.me/573001234567?text=${message}`,
                  "_blank",
                );
              }}
              variant="outline"
              className="w-full border-white/30 text-white hover:bg-white/10 h-12"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              WhatsApp
            </Button>
          </div>

          <div className="mt-8 pt-8 border-t border-white/20">
            <h3 className="text-lg mb-4">
              Síguenos en redes sociales
            </h3>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <span>📘</span>
              </div>
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <span>📷</span>
              </div>
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <span>🐦</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </div>
);

function AppContent() {
  const { user, isAdmin } = useAuth();
  const [currentSection, setCurrentSection] =
    useState("inicio");
  const [showChat, setShowChat] = useState(false);
  const [chatMinimized, setChatMinimized] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (section: string) => {
    setCurrentSection(section);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenChat = () => {
    setShowChat(true);
    setChatMinimized(false);
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "¡Hola! Me gustaría obtener información sobre Samaria Beach House",
    );
    window.open(
      `https://wa.me/573001234567?text=${message}`,
      "_blank",
    );
    toast.success("Redirigiendo a WhatsApp...");
  };

  const handleCall = () => {
    window.open("tel:+573001234567", "_self");
    toast.success("Iniciando llamada...");
  };

  if (currentSection === "auth") {
    return (
      <ModernAuthForm
        onSuccess={() => setCurrentSection("inicio")}
        onBack={() => setCurrentSection("inicio")}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <ModernHeader
        onNavigate={handleNavigate}
        currentSection={currentSection}
        isScrolled={isScrolled}
      />

      <main>
        {currentSection === "inicio" && (
          <ModernHomePage
            onNavigate={handleNavigate}
            onOpenChat={handleOpenChat}
          />
        )}
        {currentSection === "habitaciones" && <RoomsPage />}
        {currentSection === "menu" && <MenuPage />}
        {currentSection === "actividades" && (
          <ActividadesPage onOpenChat={handleOpenChat} />
        )}
        {currentSection === "eventos" && (
          <EventosPage onOpenChat={handleOpenChat} />
        )}
        {currentSection === "lugares" &&
          user?.role === "member" && <LugaresPage />}
        {currentSection === "contacto" && (
          <ContactPage onOpenChat={handleOpenChat} />
        )}
        {currentSection === "admin" && isAdmin() && (
          <AdminPanel />
        )}
      </main>

      {/* Floating Action Buttons */}
      {!showChat &&
        !chatMinimized &&
        currentSection !== "auth" && (
          <div className="fixed bottom-8 right-8 z-40 flex flex-col space-y-3">
            {/* WhatsApp Button */}
            <motion.div
              initial={{ scale: 0, rotate: 180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 1.2, type: "spring" }}
            >
              <Button
                onClick={handleWhatsApp}
                className="w-12 h-12 rounded-full bg-green-500 hover:bg-green-600 shadow-xl hover:shadow-2xl transition-all duration-300"
                title="WhatsApp"
              >
                <MessageCircle className="w-6 h-6" />
              </Button>
            </motion.div>

            {/* Phone Button */}
            <motion.div
              initial={{ scale: 0, rotate: 180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 1.1, type: "spring" }}
            >
              <Button
                onClick={handleCall}
                className="w-12 h-12 rounded-full bg-blue-500 hover:bg-blue-600 shadow-xl hover:shadow-2xl transition-all duration-300"
                title="Llamar"
              >
                <Phone className="w-6 h-6" />
              </Button>
            </motion.div>

            {/* Chat Button */}
            <motion.div
              initial={{ scale: 0, rotate: 180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 1, type: "spring" }}
            >
              <Button
                onClick={handleOpenChat}
                className="w-14 h-14 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 shadow-xl hover:shadow-2xl transition-all duration-300"
                title="Chat en vivo"
              >
                <MessageSquare className="w-6 h-6" />
              </Button>
            </motion.div>
          </div>
        )}

      {/* Minimized Chat Indicator */}
      {chatMinimized && (
        <Button
          onClick={() => {
            setShowChat(true);
            setChatMinimized(false);
          }}
          className="fixed bottom-8 right-8 z-40 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 shadow-xl"
        >
          <MessageSquare className="w-5 h-5 mr-2" />
          Chat
        </Button>
      )}

      {/* Chat Window */}
      <ChatWindow
        isOpen={showChat}
        onClose={() => {
          setShowChat(false);
          setChatMinimized(false);
        }}
        onMinimize={() => {
          setShowChat(false);
          setChatMinimized(true);
        }}
      />

      <Toaster richColors position="top-right" />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}