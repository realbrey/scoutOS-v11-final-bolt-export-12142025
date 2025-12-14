import { useState, useEffect } from 'react';
import { X, Send, Sparkles, FileText, TrendingUp, Scale } from 'lucide-react';
import { CatalogItem } from '../data/catalogData';

interface ScoutAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDeal: CatalogItem | null;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function ScoutAssistant({ isOpen, onClose, selectedDeal }: ScoutAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [input, setInput] = useState('');

  useEffect(() => {
    if (isOpen && selectedDeal && messages.length === 0) {
      analyzeSong();
    }
  }, [isOpen, selectedDeal]);

  const analyzeSong = async () => {
    if (!selectedDeal) return;

    setIsTyping(true);
    await new Promise(resolve => setTimeout(resolve, 1500));

    const analysis = `I've analyzed "${selectedDeal.song}" by ${selectedDeal.artist}.\n\n` +
      `✅ **Key Findings:**\n` +
      `• ${selectedDeal.share}% writer share available\n` +
      `• ${(selectedDeal.streams / 1000000000).toFixed(1)}B total streams\n` +
      `• Publisher: ${selectedDeal.publisher}\n` +
      `• Status: ${selectedDeal.status}\n\n` +
      (selectedDeal.status === 'BLOCKED'
        ? '⚠️ **Risk Alert:** This catalog is currently BLOCKED by a major label admin deal. Recommend proceeding with caution and conducting thorough due diligence.'
        : selectedDeal.status === 'TARGET'
        ? '🎯 **Recommendation:** Strong acquisition target with favorable terms and rights availability.'
        : '🔍 **Action Required:** Additional investigation needed before proceeding with acquisition.');

    setMessages([
      {
        id: Date.now().toString(),
        role: 'assistant',
        content: analysis,
        timestamp: new Date(),
      }
    ]);
    setIsTyping(false);
  };

  const handleQuickPrompt = async (prompt: string) => {
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: prompt,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    await new Promise(resolve => setTimeout(resolve, 2000));

    let response = '';
    if (prompt.includes('Risk Report')) {
      response = `**Risk Assessment Report**\n\n` +
        `**Legal Risks:** ${selectedDeal?.status === 'BLOCKED' ? 'HIGH' : 'LOW'}\n` +
        `**Market Risks:** MEDIUM\n` +
        `**Reversion Risk:** ${selectedDeal?.reversion === 'N/A' ? 'LOW' : 'MEDIUM'}\n\n` +
        `**Mitigation Strategy:**\n` +
        `1. Verify chain of title with ${selectedDeal?.publisher}\n` +
        `2. Review existing admin agreements\n` +
        `3. Confirm streaming data accuracy\n` +
        `4. Negotiate reversion protections`;
    } else if (prompt.includes('Offer Letter')) {
      response = `**Draft Acquisition Offer**\n\n` +
        `To: ${selectedDeal?.target}\n` +
        `Re: Acquisition of ${selectedDeal?.share}% Writer Share\n\n` +
        `We propose acquiring your ${selectedDeal?.share}% writer share in "${selectedDeal?.song}" for $${((selectedDeal?.value || 0) / 1000000).toFixed(1)}M.\n\n` +
        `**Terms:**\n` +
        `• Upfront payment: 80%\n` +
        `• Performance earnout: 20%\n` +
        `• Closing: 45 days\n\n` +
        `This offer is subject to due diligence and final documentation.`;
    } else {
      response = `**Comparable Sales Analysis**\n\n` +
        `Based on recent transactions:\n\n` +
        `📊 Similar catalog sales (2023-2024):\n` +
        `• Producer catalogs: 8-12x annual royalties\n` +
        `• Writer shares: 10-15x annual royalties\n` +
        `• Streaming multiples: $0.003-$0.005 per stream\n\n` +
        `Your target falls within market range at ${((selectedDeal?.value || 0) / selectedDeal!.streams * 1000).toFixed(4)} per stream.`;
    }

    const assistantMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: response,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, assistantMsg]);
    setIsTyping(false);
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    const assistantMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: 'I can help you analyze this deal. Try using one of the quick prompts below for detailed insights on risks, valuations, and comparable sales.',
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, assistantMsg]);
    setIsTyping(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed right-0 top-0 h-screen w-full sm:w-96 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-l border-slate-200 dark:border-slate-700 shadow-2xl z-[70] flex flex-col overscroll-contain" style={{ overscrollBehavior: 'contain' }}>
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-500 text-white p-4 flex items-center justify-between sticky top-0 z-10 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5" />
          <h3 className="font-bold">ScoutOS Assistant</h3>
        </div>
        <button onClick={onClose} className="hover:bg-emerald-700 p-2 rounded min-h-[44px] min-w-[44px] flex items-center justify-center touch-manipulation">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-4" style={{ overscrollBehavior: 'contain' }}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-lg p-3 ${
                msg.role === 'user'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-900'
              }`}
            >
              <p className="text-sm whitespace-pre-line">{msg.content}</p>
              <p className="text-xs opacity-70 mt-1">
                {msg.timestamp.toLocaleTimeString()}
              </p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-slate-100 rounded-lg p-3">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-slate-200 dark:border-slate-700 p-4 space-y-3 bg-white dark:bg-slate-900 sticky bottom-0 flex-shrink-0">
        <div className="grid grid-cols-1 gap-2">
          <button
            onClick={() => handleQuickPrompt('Generate Risk Report')}
            className="flex items-center gap-2 px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-sm font-medium text-slate-700 transition-colors"
          >
            <Scale className="w-4 h-4" />
            Generate Risk Report
          </button>
          <button
            onClick={() => handleQuickPrompt('Draft Offer Letter')}
            className="flex items-center gap-2 px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-sm font-medium text-slate-700 transition-colors"
          >
            <FileText className="w-4 h-4" />
            Draft Offer Letter
          </button>
          <button
            onClick={() => handleQuickPrompt('Find Comparable Sales')}
            className="flex items-center gap-2 px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-sm font-medium text-slate-700 transition-colors"
          >
            <TrendingUp className="w-4 h-4" />
            Find Comparable Sales
          </button>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask anything..."
            className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
          />
          <button
            onClick={handleSend}
            className="bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded-lg transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
