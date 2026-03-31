import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import { regions } from '../../data/areas';
import { getDashboardData, type Message } from '../../data/mockDashboard';

export function MessagesPage() {
  const { regionId, localAreaId } = useParams();
  const region = regions.find(r => r.id === regionId);
  const localArea = region?.localAreas.find(a => a.id === localAreaId);
  const areaName = localArea?.name || 'Area';
  const data = getDashboardData(areaName);

  const [messages, setMessages] = useState<Message[]>(data.messages);
  const [selectedMsg, setSelectedMsg] = useState<Message | null>(null);
  const [newText, setNewText] = useState('');

  const handleSend = () => {
    if (!newText.trim() || !selectedMsg) return;
    setMessages(messages.map(m => {
      if (m.id !== selectedMsg.id) return m;
      const updated = {
        ...m,
        messages: [...m.messages, { sender: 'You', text: newText, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }],
      };
      setSelectedMsg(updated);
      return updated;
    }));
    setNewText('');
  };

  const handleSelectMsg = (msg: Message) => {
    setSelectedMsg(msg);
    // Mark as read
    setMessages(messages.map(m => m.id === msg.id ? { ...m, unread: false } : m));
  };

  if (selectedMsg) {
    return (
      <div className="h-full flex flex-col animate-fade-in">
        {/* Chat header */}
        <div className="px-4 py-3 border-b border-white/5 flex items-center gap-3 shrink-0">
          <button onClick={() => setSelectedMsg(null)} className="text-white/40 hover:text-white/70 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-[10px] font-bold">
            {selectedMsg.fromInitials}
          </div>
          <div>
            <p className="text-sm font-medium text-white/80">{selectedMsg.from}</p>
            <p className="text-[10px] text-white/30">Online</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {selectedMsg.messages.map((msg, i) => {
            const isYou = msg.sender === 'You';
            return (
              <div key={i} className={`flex ${isYou ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${
                  isYou
                    ? 'bg-blue-600 text-white rounded-br-md'
                    : 'glass text-white/70 rounded-bl-md'
                }`}>
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                  <p className={`text-[9px] mt-1 ${isYou ? 'text-blue-200/50' : 'text-white/20'}`}>{msg.time}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input */}
        <div className="px-4 py-3 border-t border-white/5 flex gap-3 shrink-0">
          <input
            value={newText}
            onChange={e => setNewText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/40"
          />
          <button onClick={handleSend} className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-xl transition-colors">
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 animate-fade-in">
      <div className="mb-5">
        <h1 className="text-xl font-bold text-white">Messages</h1>
        <p className="text-sm text-white/40 mt-0.5">Private conversations with Team Najeeb Mulla</p>
      </div>

      <div className="space-y-1">
        {messages.map(msg => (
          <button
            key={msg.id}
            onClick={() => handleSelectMsg(msg)}
            className="w-full glass glass-hover rounded-xl p-4 text-left transition-all duration-200 flex items-center gap-3"
          >
            <div className="relative">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
                {msg.fromInitials}
              </div>
              {msg.unread && (
                <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-blue-500 rounded-full border-2 border-[#0f172a]" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className={`text-sm font-medium truncate ${msg.unread ? 'text-white' : 'text-white/70'}`}>{msg.from}</p>
                <span className="text-[10px] text-white/25 shrink-0 ml-2">{msg.date}</span>
              </div>
              <p className={`text-xs truncate mt-0.5 ${msg.unread ? 'text-white/50' : 'text-white/30'}`}>{msg.preview}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
