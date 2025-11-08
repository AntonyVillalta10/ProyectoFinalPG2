import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { ChatMessage } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { Send, MessageSquare, X, Minimize2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ChatWindowProps {
  isOpen: boolean;
  onClose: () => void;
  onMinimize: () => void;
}

export function ChatWindow({ isOpen, onClose, onMinimize }: ChatWindowProps) {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize with welcome message
    if (messages.length === 0) {
      const welcomeMessage: ChatMessage = {
        id: '1',
        userId: 'admin',
        userName: 'Samaria Beach House Staff',
        message: '¡Hola! Soy el asistente de Samaria Beach House. ¿En qué puedo ayudarte hoy?',
        timestamp: new Date(),
        isAdmin: true
      };
      setMessages([welcomeMessage]);
    }
  }, [messages.length]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !user) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      userId: user.id,
      userName: user.name,
      message: newMessage,
      timestamp: new Date(),
      isAdmin: false
    };

    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');
    setIsTyping(true);

    // Simulate admin response
    setTimeout(() => {
      const adminResponses = [
        'Gracias por contactarnos. Un administrador te responderá en breve.',
        'Hemos recibido tu mensaje. ¿Hay algo específico en lo que pueda ayudarte?',
        'Perfecto, permíteme revisar eso por ti. Te respondo en un momento.',
        'Excelente pregunta. Déjame consultar con el equipo y te doy una respuesta completa.',
        'Entiendo tu solicitud. Voy a transferirte con un especialista que puede ayudarte mejor.'
      ];

      const adminMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        userId: 'admin',
        userName: 'Samaria Beach House Staff',
        message: adminResponses[Math.floor(Math.random() * adminResponses.length)],
        timestamp: new Date(),
        isAdmin: true
      };

      setMessages(prev => [...prev, adminMessage]);
      setIsTyping(false);
    }, 1500 + Math.random() * 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) return null;

  if (!user) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Card className="w-80 shadow-xl">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg flex items-center">
              <MessageSquare className="w-5 h-5 mr-2 text-blue-600" />
              Chat de Soporte
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="text-center py-8">
            <p className="text-slate-600 mb-4">
              Inicia sesión para chatear con nuestro equipo de soporte
            </p>
            <Button onClick={onClose} className="bg-blue-600 hover:bg-blue-700">
              Iniciar sesión
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Card className="w-80 h-96 shadow-xl flex flex-col">
        <CardHeader className="flex flex-row items-center justify-between pb-2 shrink-0">
          <CardTitle className="text-lg flex items-center">
            <MessageSquare className="w-5 h-5 mr-2 text-blue-600" />
            Chat de Soporte
            <Badge variant="default" className="ml-2 bg-green-500">
              En línea
            </Badge>
          </CardTitle>
          <div className="flex space-x-1">
            <Button variant="ghost" size="sm" onClick={onMinimize}>
              <Minimize2 className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        
        <ScrollArea className="flex-1 px-4">
          <div className="space-y-3 pb-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isAdmin ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.isAdmin
                      ? 'bg-slate-100 text-slate-800'
                      : 'bg-blue-600 text-white'
                  }`}
                >
                  <div className="text-sm">
                    {message.message}
                  </div>
                  <div
                    className={`text-xs mt-1 opacity-70 ${
                      message.isAdmin ? 'text-slate-500' : 'text-blue-100'
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-slate-100 text-slate-800 p-3 rounded-lg">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>
        
        <div className="border-t p-3 shrink-0">
          <div className="flex space-x-2">
            <Input
              placeholder="Escribe tu mensaje..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1"
            />
            <Button 
              onClick={handleSendMessage}
              disabled={!newMessage.trim()}
              size="sm"
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}