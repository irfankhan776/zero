import React, { useState, useRef, useEffect } from 'react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage } from '../types';
import { MessageSquare, X, Send } from 'lucide-react';

interface ChatbotProps {
    isMobileMenuOpen: boolean;
}

const Chatbot: React.FC<ChatbotProps> = ({ isMobileMenuOpen }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: 'bot', text: "Welcome to Zero Barbershop — want to book a service or ask about our offers?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async (messageText?: string) => {
    const textToSend = messageText || input;
    if (textToSend.trim() === '' || isLoading) return;

    const userMessage: ChatMessage = { sender: 'user', text: textToSend };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const botResponseText = await sendMessageToGemini(textToSend);
      const botMessage: ChatMessage = { sender: 'bot', text: botResponseText };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = { sender: 'bot', text: "Sorry, I'm having trouble connecting. Please try again later." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const QuickReplyButton: React.FC<{text: string}> = ({ text }) => (
    <button 
        onClick={() => handleSend(text)}
        disabled={isLoading}
        className="px-3 py-1.5 bg-slate-800/70 text-cyan-300 rounded-full text-sm border border-cyan-500/20 hover:bg-slate-700/90 transition-colors disabled:opacity-50">
        {text}
    </button>
  );

  return (
    <>
      <div className={`fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-50 transition-all duration-300 ${isOpen || isMobileMenuOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}>
        <button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-tr from-cyan-500 to-magenta-500 text-white rounded-full p-3 md:p-4 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-110"
          aria-label="Open chat"
        >
          <MessageSquare size={24} className="md:w-7 md:h-7" />
        </button>
      </div>

      <div className={`fixed bottom-0 right-0 sm:bottom-8 sm:right-8 z-50 w-full sm:w-96 h-[70%] sm:h-[500px] flex flex-col bg-slate-950/60 backdrop-blur-2xl border border-cyan-500/20 rounded-t-lg sm:rounded-lg shadow-2xl shadow-cyan-500/10 transition-all duration-500 ease-in-out ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
        <header className="flex items-center justify-between p-4 border-b border-cyan-500/20 relative">
           <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/4 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
          <h3 className="font-['Orbitron'] font-bold text-lg text-cyan-400 tracking-wider">Zero Assistant</h3>
          <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white" aria-label="Close chat">
            <X size={24} />
          </button>
        </header>

        <div className="flex-1 p-4 overflow-y-auto space-y-4 chatbot-scrollbar">
          {messages.map((msg, index) => (
            <div key={index}>
              <div className={`flex ${msg.sender === 'bot' ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[80%] rounded-lg px-4 py-2 ${msg.sender === 'bot' ? 'bg-slate-800/50 text-gray-200 border border-white/10' : 'bg-gradient-to-br from-cyan-600 to-cyan-800 text-white'}`}>
                  {msg.text}
                </div>
              </div>
              {msg.sender === 'bot' && index === 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                    <QuickReplyButton text="Book an appointment" />
                    <QuickReplyButton text="Our Services" />
                    <QuickReplyButton text="Special Offers" />
                </div>
              )}
            </div>
          ))}
          {isLoading && (
             <div className="flex justify-start">
               <div className="bg-slate-800/50 rounded-lg px-4 py-3 flex items-center space-x-1.5 border border-white/10">
                 <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse drop-shadow-[0_0_2px_rgba(0,255,255,0.8)] delay-0"></span>
                 <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse drop-shadow-[0_0_2px_rgba(0,255,255,0.8)] delay-200"></span>
                 <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse drop-shadow-[0_0_2px_rgba(0,255,255,0.8)] delay-400"></span>
               </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t border-cyan-500/20">
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && handleSend()}
              placeholder="Ask a question..."
              className="w-full bg-slate-900/50 border border-cyan-500/30 rounded-md p-3 text-white focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
              disabled={isLoading}
            />
            <button onClick={() => handleSend()} disabled={isLoading || !input} className="bg-cyan-500 text-black p-3 rounded-md disabled:opacity-50 neon-glow-button">
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Chatbot;