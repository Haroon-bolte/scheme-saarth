import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MicrophoneIcon, PaperAirplaneIcon, ShieldExclamationIcon, LightBulbIcon, DocumentCheckIcon, SparklesIcon, TrashIcon, PaperClipIcon, DocumentIcon, XMarkIcon } from '@heroicons/react/24/solid';
import GlassCard from '../components/GlassCard';
import { useTranslation } from 'react-i18next';
import { fetchSchemeData } from '../api/api';

const Chat = () => {
  const { t, i18n } = useTranslation();

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState([]);
  const fileInputRef = useRef(null);
  const scrollRef = useRef(null);

  // Update initial greeting when language changes
  useEffect(() => {
    setMessages(prev => {
      // Keep other messages, but always ensure the first greeting is in the correct language
      const greetingMsg = { id: 1, text: t('chat_greeting'), sender: 'ai', isGreeting: true, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) };
      if (prev.length === 0) return [greetingMsg];
      const newMessages = [...prev];
      if (newMessages[0].isGreeting) {
        newMessages[0].text = t('chat_greeting');
      }
      return newMessages;
    });
  }, [i18n.language, t]);

  // Initialize Speech Recognition
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = SpeechRecognition ? new SpeechRecognition() : null;

  if (recognition) {
    recognition.continuous = false;
    recognition.interimResults = false;
    
    // Set recognition language based on selected i18n language
    if (i18n.language === 'hi') {
      recognition.lang = 'hi-IN';
    } else if (i18n.language === 'mr') {
      recognition.lang = 'mr-IN';
    } else {
      recognition.lang = 'en-US';
    }
  }

  const quickReplies = ['PMAY Help', 'Document Issues', 'Check Eligibility'];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (!recognition) return;

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(prev => (prev + ' ' + transcript).trim());
    };

    recognition.onend = () => setIsListening(false);
    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
    };
  }, [recognition]);

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    setAttachedFiles(prev => [...prev, ...files]);
  };

  const removeAttachedFile = (index) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const toggleListening = () => {
    if (!recognition) {
      alert(t('voice_unsupported'));
      return;
    }
    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      recognition.start();
      setIsListening(true);
    }
  };

  const handleSend = async (text) => {
    if (!text.trim() && attachedFiles.length === 0) return;
    
    // Process attached files
    const fileData = attachedFiles.map(f => ({
      name: f.name,
      id: Date.now() + Math.random(),
      size: (f.size / 1024).toFixed(1) + ' KB',
      date: new Date().toLocaleDateString()
    }));

    // Add to Document Vault in localStorage
    const savedVault = JSON.parse(localStorage.getItem('saarthi_vault') || '[]');
    localStorage.setItem('saarthi_vault', JSON.stringify([...savedVault, ...fileData]));

    // Add user message
    setMessages(prev => [...prev, { 
      id: Date.now(), 
      text, 
      files: fileData,
      sender: 'user', 
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
    }]);

    setInput('');
    setAttachedFiles([]);
    setIsTyping(true);

    const query = text + (fileData.length > 0 ? ` (Uploaded documents: ${fileData.map(f => f.name).join(', ')})` : '');

    try {
      const response = await fetchSchemeData(query, "general");
      
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        isStructured: true,
        data: response,
        sender: 'ai', 
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
      }]);
    } catch (error) {
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        text: "I'm sorry, I couldn't reach the server. Please ensure the backend is running.", 
        sender: 'ai', 
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      { id: Date.now(), text: t('chat_greeting'), sender: 'ai', isGreeting: true, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }
    ]);
  };

  return (
    <div className="max-w-4xl mx-auto h-[85vh] flex flex-col relative pb-4">
      <GlassCard className="flex items-center justify-between gap-4 rounded-b-none py-4 relative z-10 border-b-0 px-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-saffron to-blue p-0.5">
            <div className="w-full h-full bg-gray-900 rounded-full flex justify-center items-center font-bold text-xl relative">
              S
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900"></div>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold">Saarthi AI Agent</h2>
            <p className="text-xs text-green-400">{t('ai_agent_online')}</p>
          </div>
        </div>
        <button onClick={handleClearChat} className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-red-400" title="Clear Chat">
          <TrashIcon className="w-5 h-5" />
        </button>
      </GlassCard>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-black/20 backdrop-blur-sm border-x border-white/10" ref={scrollRef}>
        {messages.map((msg) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={msg.id} 
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] px-5 py-4 rounded-3xl ${
              msg.sender === 'user' 
                ? 'chat-bubble-user' 
                : 'chat-bubble-ai'
            }`}>
              
              {msg.files && msg.files.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {msg.files.map((file, i) => (
                    <div key={i} className="bg-white/10 p-2 rounded-xl flex items-center gap-2 border border-white/10 shrink-0">
                      <DocumentIcon className="w-5 h-5 text-white/70" />
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold truncate max-w-[100px]">{file.name}</span>
                        <span className="text-[8px] opacity-60">{file.size}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {!msg.isStructured ? (
                <p className="text-sm md:text-base whitespace-pre-wrap">{msg.text}</p>
              ) : (
                <div className="space-y-4 text-sm md:text-base">
                  {/* Confidence Badge */}
                  {msg.data.confidence && (
                    <div className="flex justify-end mb-2">
                       <span className="bg-white/20 text-xs px-2 py-1 rounded-full font-semibold">
                         Confidence: {msg.data.confidence}%
                       </span>
                    </div>
                  )}

                  {/* Understanding */}
                  {msg.data.understanding && (
                    <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                      <p className="text-gray-200">{msg.data.understanding}</p>
                    </div>
                  )}

                  {/* Reasoning */}
                  {msg.data.likely_reasoning && (
                    <div className="border-l-2 border-l-blue pl-3 py-1">
                      <h4 className="font-semibold text-blue-300 flex items-center gap-1 mb-1"><SparklesIcon className="w-4 h-4"/> Reasoning</h4>
                      <pre className="whitespace-pre-wrap font-sans text-gray-300 bg-transparent p-0 m-0">{msg.data.likely_reasoning}</pre>
                    </div>
                  )}

                  {/* Problems Found */}
                  {msg.data.problems_found && msg.data.problems_found.length > 0 && (
                    <div className="border-l-2 border-l-red-400 pl-3 py-1">
                      <h4 className="font-semibold text-red-300 flex items-center gap-1 mb-1"><ShieldExclamationIcon className="w-4 h-4"/> Problems Found</h4>
                      <ul className="list-disc list-inside text-gray-300 space-y-1">
                        {msg.data.problems_found.map((p, i) => <li key={i}>{p}</li>)}
                      </ul>
                    </div>
                  )}

                  {/* Document Check */}
                  {msg.data.document_check && msg.data.document_check.length > 0 && (
                    <div className="border-l-2 border-l-purple-400 pl-3 py-1">
                      <h4 className="font-semibold text-purple-300 flex items-center gap-1 mb-1"><DocumentCheckIcon className="w-4 h-4"/> Document Check</h4>
                      <ul className="list-disc list-inside text-gray-300 space-y-1">
                        {msg.data.document_check.map((d, i) => <li key={i}>{d}</li>)}
                      </ul>
                    </div>
                  )}

                  {/* Next Steps */}
                  {msg.data.next_steps && msg.data.next_steps.length > 0 && (
                    <div className="border-l-2 border-l-success pl-3 py-1">
                      <h4 className="font-semibold text-green-300 flex items-center gap-1 mb-1"><LightBulbIcon className="w-4 h-4"/> Next Steps</h4>
                      <ul className="list-decimal list-inside text-gray-300 space-y-1">
                        {msg.data.next_steps.map((n, i) => <li key={i}>{n}</li>)}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              <div className={`text-[10px] mt-2 text-right ${msg.sender === 'user' ? 'text-saffron-200' : 'text-gray-400'}`}>
                {msg.time}
              </div>
            </div>
          </motion.div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white/10 px-4 py-3 rounded-2xl rounded-tl-none border border-white/5 flex gap-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <GlassCard className="rounded-t-none pt-4 pb-4">
        {/* Quick Replies */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-none">
          {quickReplies.map((reply, i) => (
            <button 
              key={i}
              onClick={() => handleSend(reply)}
              className="shrink-0 bg-white/5 hover:bg-white/10 border border-white/20 text-xs px-3 py-1.5 rounded-full transition-colors"
            >
              {reply}
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-2">
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            multiple 
            onChange={handleFileSelect}
            accept="image/*,.pdf"
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="p-3 bg-white/5 hover:bg-white/10 text-saffron rounded-full transition-colors shrink-0"
            title="Attach documents"
          >
            <PaperClipIcon className="w-6 h-6" />
          </button>

          <button 
            onClick={toggleListening}
            className={`p-3 rounded-full transition-colors shrink-0 ${
              isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-white/5 hover:bg-white/10 text-saffron'
            }`}
            title={isListening ? "Stop listening" : "Start voice dictation"}
          >
            <MicrophoneIcon className="w-6 h-6" />
          </button>

          <div className="flex-1 relative flex flex-col">
            {attachedFiles.length > 0 && (
              <div className="absolute bottom-full left-0 mb-2 flex flex-wrap gap-2 max-h-32 overflow-y-auto w-full p-2 bg-black/60 backdrop-blur-md rounded-xl border border-white/10 shadow-2xl">
                {attachedFiles.map((file, i) => (
                  <div key={i} className="flex items-center gap-2 bg-white/10 px-2 py-1 rounded-lg border border-white/5 text-[10px]">
                    <span className="truncate max-w-[80px]">{file.name}</span>
                    <button onClick={() => removeAttachedFile(i)} className="text-gray-400 hover:text-red-400">
                      <XMarkIcon className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend(input)}
              placeholder={t('chat') + "..."}
              className="w-full bg-black/40 border border-white/20 text-white placeholder-gray-400 px-5 py-3 rounded-full focus:outline-none focus:border-saffron focus:ring-1 focus:ring-saffron transition-all"
            />
          </div>
          <button 
            onClick={() => handleSend(input)}
            className={`p-3 rounded-full transition-colors ${input.trim() ? 'bg-saffron hover:bg-orange-600 text-white shadow-lg' : 'bg-white/5 text-gray-500'}`}
          >
            <PaperAirplaneIcon className="w-6 h-6 rotate-90 translate-x-0.5 -translate-y-0.5" />
          </button>
        </div>
      </GlassCard>
    </div>
  );
};

export default Chat;
