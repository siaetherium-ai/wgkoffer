
import React, { useState } from 'react';
import { Search, Filter, MessageSquare, AlertCircle, CheckCircle, Clock, Send, Paperclip } from 'lucide-react';
import { StorageService } from '../../services/storage';
import { SupportTicket, TicketMessage } from '../../types';

export const AdminSupport = () => {
  const [tickets, setTickets] = useState<SupportTicket[]>(StorageService.getTickets());
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [messages, setMessages] = useState<TicketMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');

  const handleTicketSelect = (ticket: SupportTicket) => {
      setSelectedTicket(ticket);
      setMessages(StorageService.getTicketMessages(ticket.id));
  };

  const handleSendMessage = (e: React.FormEvent) => {
      e.preventDefault();
      if (!newMessage.trim() || !selectedTicket) return;

      const msg: TicketMessage = {
          id: `m_${Date.now()}`,
          ticket_id: selectedTicket.id,
          sender_id: 'u_admin', // Logged in admin
          sender_name: 'Agente de Soporte',
          is_agent: true,
          message: newMessage,
          created_at: new Date().toISOString()
      };

      StorageService.addTicketMessage(msg);
      setMessages(prev => [...prev, msg]);
      setNewMessage('');
  };

  const handleStatusChange = (status: string) => {
      if(selectedTicket) {
          StorageService.updateTicketStatus(selectedTicket.id, status);
          setSelectedTicket({...selectedTicket, status: status as any});
          setTickets(prev => prev.map(t => t.id === selectedTicket.id ? {...t, status: status as any} : t));
      }
  };

  return (
    <div className="h-[calc(100vh-140px)] animate-fade-in flex flex-col">
        <div className="flex justify-between items-center mb-6">
            <div>
                <h1 className="text-3xl font-serif font-bold text-brand-black">Centro de Soporte</h1>
                <p className="text-gray-500 text-sm">Gestiona tickets e incidencias de clientes.</p>
            </div>
            <button className="bg-brand-black text-white px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider">
                Configuración SLA
            </button>
        </div>

        <div className="flex-1 flex gap-6 overflow-hidden">
            {/* Ticket List */}
            <div className="w-1/3 bg-white border border-gray-200 rounded-xl flex flex-col">
                <div className="p-4 border-b border-gray-200 bg-gray-50 rounded-t-xl flex gap-2">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                        <input type="text" placeholder="Buscar ticket..." className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-brand-navy" />
                    </div>
                    <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-100 text-gray-600"><Filter size={18} /></button>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-2">
                    {tickets.map(ticket => (
                        <div 
                            key={ticket.id}
                            onClick={() => handleTicketSelect(ticket)}
                            className={`p-4 rounded-lg border cursor-pointer transition-all ${
                                selectedTicket?.id === ticket.id 
                                ? 'bg-blue-50 border-blue-200 shadow-sm' 
                                : 'bg-white border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                            }`}
                        >
                            <div className="flex justify-between mb-2">
                                <span className="font-mono text-xs text-gray-500 font-bold">{ticket.ticket_number}</span>
                                <span className="text-[10px] text-gray-400">{new Date(ticket.updated_at).toLocaleDateString()}</span>
                            </div>
                            <h4 className="font-bold text-sm text-brand-black mb-1 line-clamp-1">{ticket.subject}</h4>
                            <p className="text-xs text-gray-500 line-clamp-2 mb-3">{ticket.description}</p>
                            <div className="flex gap-2">
                                <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                                    ticket.status === 'abierto' ? 'bg-green-100 text-green-700' : 
                                    ticket.status === 'en_progreso' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
                                }`}>{ticket.status.replace('_', ' ')}</span>
                                <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                                    ticket.priority === 'alta' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'
                                }`}>{ticket.priority}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Detail & Chat Area */}
            <div className="flex-1 bg-white border border-gray-200 rounded-xl flex flex-col overflow-hidden">
                {selectedTicket ? (
                    <>
                        {/* Header */}
                        <div className="p-6 border-b border-gray-200 flex justify-between items-start bg-gray-50">
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <h2 className="font-bold text-xl text-brand-black">{selectedTicket.subject}</h2>
                                    <span className="font-mono text-xs bg-white border border-gray-200 px-2 py-1 rounded text-gray-500">{selectedTicket.ticket_number}</span>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-gray-600">
                                    <span className="flex items-center gap-1"><AlertCircle size={14} /> {selectedTicket.category}</span>
                                    <span className="flex items-center gap-1">Usuario: <span className="font-bold">{selectedTicket.user_name}</span></span>
                                </div>
                            </div>
                            <select 
                                value={selectedTicket.status}
                                onChange={(e) => handleStatusChange(e.target.value)}
                                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm font-bold shadow-sm focus:outline-none"
                            >
                                <option value="abierto">Abierto</option>
                                <option value="en_progreso">En Progreso</option>
                                <option value="resuelto">Resuelto</option>
                                <option value="cerrado">Cerrado</option>
                            </select>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white">
                            {/* Original Description */}
                            <div className="flex gap-4">
                                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center font-bold text-xs">U</div>
                                <div className="flex-1">
                                    <div className="flex items-baseline gap-2 mb-1">
                                        <span className="font-bold text-sm">{selectedTicket.user_name}</span>
                                        <span className="text-xs text-gray-400">{new Date(selectedTicket.created_at).toLocaleString()}</span>
                                    </div>
                                    <div className="bg-gray-50 p-4 rounded-lg rounded-tl-none border border-gray-100 text-sm text-gray-800">
                                        {selectedTicket.description}
                                    </div>
                                </div>
                            </div>

                            {messages.map(msg => (
                                <div key={msg.id} className={`flex gap-4 ${msg.is_agent ? 'flex-row-reverse' : ''}`}>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${msg.is_agent ? 'bg-brand-navy text-white' : 'bg-gray-200'}`}>
                                        {msg.is_agent ? 'A' : 'U'}
                                    </div>
                                    <div className={`flex-1 max-w-[80%] ${msg.is_agent ? 'text-right' : ''}`}>
                                        <div className={`flex items-baseline gap-2 mb-1 ${msg.is_agent ? 'flex-row-reverse' : ''}`}>
                                            <span className="font-bold text-sm">{msg.sender_name}</span>
                                            <span className="text-xs text-gray-400">{new Date(msg.created_at).toLocaleString()}</span>
                                        </div>
                                        <div className={`p-4 rounded-lg border text-sm text-gray-800 inline-block text-left ${
                                            msg.is_agent ? 'bg-blue-50 border-blue-100 rounded-tr-none' : 'bg-gray-50 border-gray-100 rounded-tl-none'
                                        }`}>
                                            {msg.message}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Input Area */}
                        <div className="p-4 border-t border-gray-200 bg-gray-50">
                            <form onSubmit={handleSendMessage} className="flex gap-4">
                                <button type="button" className="p-2 text-gray-400 hover:text-gray-600"><Paperclip size={20} /></button>
                                <input 
                                    type="text" 
                                    className="flex-1 border border-gray-300 rounded-lg px-4 focus:outline-none focus:border-brand-navy"
                                    placeholder="Escribe una respuesta..."
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                />
                                <button 
                                    type="submit" 
                                    disabled={!newMessage.trim()}
                                    className="bg-brand-navy text-white px-6 py-2 rounded-lg font-bold text-sm hover:bg-opacity-90 disabled:opacity-50 flex items-center gap-2"
                                >
                                    Enviar <Send size={16} />
                                </button>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                        <MessageSquare size={48} className="mb-4 opacity-20" />
                        <p>Selecciona un ticket para ver los detalles</p>
                    </div>
                )}
            </div>
        </div>
    </div>
  );
};
    