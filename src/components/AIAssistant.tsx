import React, { useState, useEffect, useRef } from 'react';
import {
  MessageSquare,
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
  Sparkles,
  Bot,
  User as UserIcon,
  HelpCircle,
  RotateCcw,
  Sprout,
  Lightbulb
} from 'lucide-react';
import { ChatMessage } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface AIAssistantProps {
  currentLanguage: string;
  userLocation?: string;
  cropContext?: string;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({
  currentLanguage,
  userLocation = 'Farm Region',
  cropContext = 'Tomato & Rice'
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.English;

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      role: 'assistant',
      text: `Hello Farmer! I am "Kisan Mitra AI" - your personal smart agricultural assistant. I can answer questions about crop diseases, fertilizers, pesticides, irrigation, soil health, government schemes, market prices, and precision farming. You can type or speak in ${currentLanguage}!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<any>(null);

  // Quick prompt chips
  const promptChips = [
    'Best organic fertilizer for tomato early blight?',
    'How to prevent rice blast disease in humid weather?',
    'PM-Kisan & Government subsidies for drip irrigation',
    'Soil testing steps and ideal NPK ratio',
    'Hydroponics greenhouse cost and yield',
    'Natural pest control for cotton bollworm'
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Speech Recognition Setup
  const toggleListening = () => {
    setSpeechNotice(null);
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechNotice('Speech-to-Text is not supported in this browser. Please type your question directly.');
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;

      // Set language codes
      const langCodes: { [key: string]: string } = {
        English: 'en-US',
        Hindi: 'hi-IN',
        Tamil: 'ta-IN',
        Spanish: 'es-ES',
        Swahili: 'sw-KE',
        French: 'fr-FR',
        Portuguese: 'pt-BR'
      };
      recognition.lang = langCodes[currentLanguage] || 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        setSpeechNotice(null);
      };
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
      };
      recognition.onerror = (event: any) => {
        console.warn('Speech recognition notice:', event?.error || event);
        setIsListening(false);
        const errType = event?.error;
        if (errType === 'not-allowed' || errType === 'permission-denied') {
          setSpeechNotice('Microphone permission was dismissed or blocked by browser settings. You can type your agricultural query directly below.');
        } else if (errType === 'no-speech') {
          setSpeechNotice('No speech was detected. Tap the microphone and speak again.');
        } else if (errType === 'network') {
          setSpeechNotice('Speech service network timeout. Please type your query in the box.');
        } else if (errType !== 'aborted') {
          setSpeechNotice('Voice input is currently unavailable. You can type your query directly.');
        }
      };
      recognition.onend = () => setIsListening(false);

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.warn('Speech recognition start notice:', err);
      setIsListening(false);
      setSpeechNotice('Unable to activate microphone. Please type your question below.');
    }
  };

  // Text-To-Speech Playback
  const speakText = (text: string, msgId: string) => {
    if (!('speechSynthesis' in window)) {
      alert('Text-to-Speech is not supported in this browser.');
      return;
    }

    if (speakingMsgId === msgId) {
      window.speechSynthesis.cancel();
      setSpeakingMsgId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);

    const langCodes: { [key: string]: string } = {
      English: 'en-US',
      Hindi: 'hi-IN',
      Tamil: 'ta-IN',
      Spanish: 'es-ES',
      Swahili: 'sw-KE',
      French: 'fr-FR',
      Portuguese: 'pt-BR'
    };
    utterance.lang = langCodes[currentLanguage] || 'en-US';
    utterance.rate = 0.95;

    utterance.onend = () => setSpeakingMsgId(null);
    utterance.onerror = () => setSpeakingMsgId(null);

    setSpeakingMsgId(msgId);
    window.speechSynthesis.speak(utterance);
  };

  // Send Message
  const handleSendMessage = async (textToSend?: string) => {
    const messageText = textToSend || input;
    if (!messageText.trim()) return;

    const userMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      role: 'user',
      text: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const history = (messages || []).slice(-8).map((m) => ({
        role: m.role,
        text: m.text
      }));

      const res = await fetch('/api/assistant-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: messageText,
          chatHistory: history,
          language: currentLanguage,
          locationName: userLocation,
          cropContext
        })
      });

      if (!res.ok) {
        throw new Error(`Server returned status ${res.status}`);
      }

      const data = await res.json();

      const aiReplyMsg: ChatMessage = {
        id: 'reply-' + Date.now(),
        role: 'assistant',
        text: data.reply || 'I am happy to assist you with any farming question.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiReplyMsg]);
    } catch (err) {
      console.error('Assistant chat error:', err);
      const errorMsg: ChatMessage = {
        id: 'err-' + Date.now(),
        role: 'assistant',
        text: 'Sorry, I experienced a network issue. Please check your connection and try asking again.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 text-slate-800 shadow-sm flex items-center justify-between border border-emerald-50">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold shadow-sm">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-800">Kisan Voice & Text AI Assistant</h2>
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-semibold uppercase border border-emerald-100">
                Gemini AI
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Natural agricultural conversation, soil advice, pest remedies & voice responses in {currentLanguage}
            </p>
          </div>
        </div>
      </div>

      {/* Suggested Topics Chips */}
      <div className="space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
          <Lightbulb className="w-4 h-4 text-emerald-600" />
          <span>Popular Farming Questions:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {(promptChips || []).map((chip, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(chip)}
              className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-emerald-50 text-slate-700 text-xs font-medium border border-emerald-100 shadow-sm transition-all text-left"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Conversation Box */}
      <div className="bg-white rounded-3xl shadow-sm border border-emerald-50 overflow-hidden flex flex-col h-[520px]">
        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50/40">
          {(messages || []).map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[82%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-sm relative group ${
                  msg.role === 'user'
                    ? 'bg-emerald-600 text-white rounded-tr-none font-medium'
                    : 'bg-white border border-emerald-100 text-slate-800 rounded-tl-none'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>

                <div className="flex items-center justify-between gap-4 mt-2 pt-2 border-t border-emerald-100/40 text-[10px] opacity-75">
                  <span>{msg.timestamp}</span>

                  {msg.role === 'assistant' && (
                    <button
                      onClick={() => speakText(msg.text, msg.id)}
                      className="flex items-center gap-1 font-semibold text-emerald-700 hover:text-emerald-900 transition-colors"
                      title="Listen to spoken response"
                    >
                      {speakingMsgId === msg.id ? (
                        <>
                          <VolumeX className="w-3.5 h-3.5 text-red-600" />
                          <span className="text-red-600">Stop Voice</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Listen Voice</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-slate-800 text-white flex items-center justify-center shrink-0 shadow-sm mt-1">
                  <UserIcon className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center animate-pulse">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-white border border-emerald-100 p-3 rounded-2xl text-xs text-slate-600 flex items-center gap-2 shadow-sm">
                <div className="w-3 h-3 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
                <span>Kisan AI is formulating agricultural advice...</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 bg-white border-t border-emerald-100">
          {speechNotice && (
            <div className="mb-2 p-2.5 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-xs flex items-center justify-between gap-2 animate-in fade-in">
              <span>{speechNotice}</span>
              <button
                type="button"
                onClick={() => setSpeechNotice(null)}
                className="text-amber-700 hover:text-amber-950 font-bold text-[10px] uppercase px-1.5 py-0.5 rounded bg-amber-200/50"
              >
                Dismiss
              </button>
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            {/* Mic Speech-to-text Button */}
            <button
              type="button"
              onClick={toggleListening}
              className={`p-3 rounded-2xl transition-all shadow-sm ${
                isListening
                  ? 'bg-red-500 text-white animate-pulse'
                  : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-100'
              }`}
              title="Speak your question"
            >
              {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isListening ? 'Listening to your voice...' : t.typeMessage}
              className="flex-1 py-3 px-4 text-xs sm:text-sm bg-slate-50 border border-emerald-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 font-medium"
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="p-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white shadow-sm transition-all flex items-center justify-center"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
