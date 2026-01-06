
import React, { useState, useRef, useEffect } from 'react';
import { Send, Smartphone, Mail, MessageCircle, MoreVertical, ShieldCheck, Zap } from 'lucide-react';
import { processSupportQuery } from '../services/geminiService';
import { Channel, ChatMessage } from '../types';

export const OmniSimulator: React.FC = () => {
  const [activeChannel, setActiveChannel] = useState<Channel>('WhatsApp');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isProcessing) return;

    const userMsg: ChatMessage = {
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsProcessing(true);

    const result = await processSupportQuery(input, activeChannel);

    const assistantMsg: ChatMessage = {
      role: 'assistant',
      content: result.resolution,
      timestamp: new Date(),
    };

    const systemMsg: ChatMessage = {
      role: 'system',
      content: `[Automated] Category: ${result.category} | Action: ${result.action} | Sentiment: ${result.sentiment}`,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, assistantMsg, systemMsg]);
    setIsProcessing(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 animate-fadeIn">
      {/* Sidebar - Channels */}
      <div className="lg:col-span-1 space-y-4">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Select Channel</h3>
          <div className="space-y-2">
            <ChannelButton 
              label="WhatsApp" 
              icon={<MessageCircle size={18} />} 
              active={activeChannel === 'WhatsApp'} 
              onClick={() => setActiveChannel('WhatsApp')} 
            />
            <ChannelButton 
              label="Email" 
              icon={<Mail size={18} />} 
              active={activeChannel === 'Email'} 
              onClick={() => setActiveChannel('Email')} 
            />
            <ChannelButton 
              label="SMS" 
              icon={<Smartphone size={18} />} 
              active={activeChannel === 'SMS'} 
              onClick={() => setActiveChannel('SMS')} 
            />
            <ChannelButton 
              label="Messenger" 
              icon={<ShieldCheck size={18} />} 
              active={activeChannel === 'Messenger'} 
              onClick={() => setActiveChannel('Messenger')} 
            />
          </div>
        </div>

        <div className="bg-indigo-600 p-6 rounded-2xl text-white">
          <Zap className="mb-2" />
          <h4 className="font-bold">Real-time AI</h4>
          <p className="text-indigo-100 text-xs mt-1">
            Gemini 3 Flash handles classification and routing instantly.
          </p>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="lg:col-span-3 flex flex-col h-[600px] bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white">
              {activeChannel === 'WhatsApp' && <MessageCircle size={20} />}
              {activeChannel === 'Email' && <Mail size={20} />}
              {activeChannel === 'SMS' && <Smartphone size={20} />}
              {activeChannel === 'Messenger' && <ShieldCheck size={20} />}
            </div>
            <div>
              <h3 className="font-bold text-slate-900">{activeChannel} Simulator</h3>
              <p className="text-xs text-emerald-600 font-medium">Thread & Needle AI Active</p>
            </div>
          </div>
          <MoreVertical className="text-slate-400" />
        </div>

        {/* Message Container */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#f8fafc]">
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
              <div className="p-6 bg-slate-100 rounded-full">
                <MessageCircle size={40} className="text-slate-400" />
              </div>
              <div>
                <p className="text-slate-600">Send a customer query to see automation in action.</p>
                <p className="text-xs">Example: "Where is my order #1234?" or "I want to return my shirt."</p>
              </div>
            </div>
          )}
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'system' ? (
                <div className="w-full text-center my-2">
                   <span className="px-3 py-1 bg-slate-200 text-slate-600 text-[10px] rounded-full font-mono uppercase">
                     {msg.content}
                   </span>
                </div>
              ) : (
                <div className={`max-w-[80%] rounded-2xl p-4 ${
                  msg.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-br-none' 
                    : 'bg-white text-slate-800 shadow-sm border border-slate-100 rounded-bl-none'
                }`}>
                  <p className="text-sm">{msg.content}</p>
                  <p className={`text-[10px] mt-1 ${msg.role === 'user' ? 'text-indigo-200' : 'text-slate-400'}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              )}
            </div>
          ))}
          {isProcessing && (
            <div className="flex justify-start">
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 rounded-bl-none">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-slate-100">
          <div className="flex items-center gap-3">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={`Type a customer message for ${activeChannel}...`}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim() || isProcessing}
              className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center hover:bg-indigo-700 transition-colors disabled:opacity-50"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ChannelButton: React.FC<{ label: string; icon: React.ReactNode; active: boolean; onClick: () => void }> = ({ label, icon, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
      active 
        ? 'bg-indigo-50 text-indigo-600 font-semibold' 
        : 'text-slate-500 hover:bg-slate-50'
    }`}
  >
    {icon}
    <span className="text-sm">{label}</span>
  </button>
);
