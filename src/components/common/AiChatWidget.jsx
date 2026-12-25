import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bot,
  ArrowUp,
  X,
  Sparkles,
  RotateCcw,
  User,
  ArrowRight,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown,
  Maximize2,
  Minimize2,
  Download,
  Terminal,
  Compass,
  Briefcase,
  GraduationCap,
  Paperclip,
  RefreshCw,
  Square,
  FileText,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { generateCareerAiResponse } from '../../lib/aiCareerEngine';
import Bot3DIcon from './Bot3DIcon';

const STORAGE_KEY = 'skillmatch_milo_chat_history_v2';

const ASSISTANT_MODES = [
  { id: 'general', label: 'Assistant', icon: Compass },
  { id: 'coach', label: 'Career Coach', icon: GraduationCap },
  { id: 'analyst', label: 'Match Analyst', icon: Briefcase },
];

const SLASH_COMMANDS = [
  { cmd: '/matches', desc: 'Rank my top AI job matches' },
  { cmd: '/gaps', desc: 'Analyze missing skills for top role' },
  { cmd: '/coverletter', desc: 'Draft tailored cover letter' },
  { cmd: '/interview', desc: 'Mock interview & prep questions' },
  { cmd: '/project', desc: 'Portfolio project blueprint for gaps' },
  { cmd: '/quiz', desc: 'Quick 3-question practice MCQ check' },
  { cmd: '/resume', desc: 'Profile & resume strength audit' },
  { cmd: '/assessments', desc: 'Recommended skill badges & awards' },
  { cmd: '/applications', desc: 'Check live application statuses' },
  { cmd: '/studio', desc: 'Open full Gemini AI workspace' },
  { cmd: '/clear', desc: 'Clear conversation history' },
];

const QUICK_PROMPTS = {
  guest: [
    'How does SkillMatch work?',
    'How do I create an account?',
    'What features are included?',
  ],
  student: [
    'What are my top job matches?',
    'What skills am I missing?',
    'Draft a cover letter for my top match',
    'Suggest a portfolio project idea',
    'Test me with a quick practice quiz',
    'Give me interview prep tips',
    'How can I boost my resume?',
  ],
  employer: [
    'Draft a job description',
    'Show my active job listings',
    'How many applicants do we have?',
    'Tips to attract top students',
  ],
  admin: [
    'Give me a platform summary',
    'Any jobs needing moderation?',
    'How many skills in catalogue?',
  ],
};

const getNowTimeLabel = () =>
  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

function getInitialMessage(modeLabel = 'Assistant') {
  return {
    id: 'welcome',
    sender: 'ai',
    timestamp: getNowTimeLabel(),
    text: `Hi! I’m **Milo**, your SkillMatch AI (${modeLabel} mode). Type \`/\` for quick commands, attach a resume, or ask about job matches, skill gaps, cover letters, and interview prep.`,
    followUps: ['What are my top job matches?', 'What skills am I missing?'],
  };
}

export default function AiChatWidget({ onNavigateTab }) {
  const { isAuthenticated, role, currentUser } = useAuth();
  const {
    studentProfile,
    employerProfile,
    jobs,
    applications,
    assessments,
    skillsCatalogue,
    profileStrength,
    addToast,
  } = useApp();

  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [assistantMode, setAssistantMode] = useState('general');
  const [inputValue, setInputValue] = useState('');
  const [attachedFiles, setAttachedFiles] = useState([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceOutputEnabled, setVoiceOutputEnabled] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [feedbackById, setFeedbackById] = useState({});

  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage errors
    }
    return [getInitialMessage('Assistant')];
  });

  const scrollRef = useRef(null);
  const fileInputRef = useRef(null);
  const msgCounterRef = useRef(messages.length + 1);
  const recognitionRef = useRef(null);
  const streamCancelRef = useRef(false);
  const streamTimerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-40)));
    } catch {
      // Ignore storage errors
    }
  }, [messages]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isStreaming, isOpen, isExpanded]);

  useEffect(() => {
    return () => {
      streamCancelRef.current = true;
      if (streamTimerRef.current) window.clearTimeout(streamTimerRef.current);
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const roleKey = !isAuthenticated ? 'guest' : role || 'student';
  const prompts = QUICK_PROMPTS[roleKey] || QUICK_PROMPTS.student;

  const matchingCommands = useMemo(() => {
    if (!inputValue.startsWith('/')) return [];
    const term = inputValue.toLowerCase();
    return SLASH_COMMANDS.filter((c) => c.cmd.startsWith(term));
  }, [inputValue]);

  const stopStreaming = useCallback(() => {
    streamCancelRef.current = true;
    if (streamTimerRef.current) {
      window.clearTimeout(streamTimerRef.current);
      streamTimerRef.current = null;
    }
    setIsStreaming(false);
    setMessages((prev) => prev.map((m) => (m.streaming ? { ...m, streaming: false } : m)));
  }, []);

  const speakText = useCallback(
    (text) => {
      if (!voiceOutputEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.cancel();
        const plain = text.replace(/\*\*/g, '').replace(/`/g, '').replace(/```[\s\S]*?```/g, '');
        const utterance = new SpeechSynthesisUtterance(plain);
        utterance.rate = 1.03;
        window.speechSynthesis.speak(utterance);
      } catch {
        // Ignore speech synthesis errors
      }
    },
    [voiceOutputEnabled]
  );

  const handleReset = () => {
    stopStreaming();
    msgCounterRef.current += 1;
    const activeMode = ASSISTANT_MODES.find((m) => m.id === assistantMode)?.label || 'Assistant';
    setMessages([
      {
        ...getInitialMessage(activeMode),
        id: `welcome-reset-${msgCounterRef.current}`,
        text: `Chat cleared! (${activeMode} mode) How can I help you with **SkillMatch** today?`,
      },
    ]);
    setAttachedFiles([]);
    setFeedbackById({});
  };

  const runStreamReply = async (queryText, filesToUse, baseMessages) => {
    streamCancelRef.current = false;
    setIsStreaming(true);

    msgCounterRef.current += 1;
    const aiMsgId = `ai-${msgCounterRef.current}`;
    const placeholder = {
      id: aiMsgId,
      sender: 'ai',
      timestamp: getNowTimeLabel(),
      text: '',
      streaming: true,
    };

    setMessages([...baseMessages, placeholder]);

    const reply = await generateCareerAiResponse({
      query: queryText,
      files: filesToUse,
      attachedFiles: filesToUse.map((f) => f.name),
      assistantMode,
      isAuthenticated,
      role: roleKey,
      currentUser,
      studentProfile,
      employerProfile,
      jobs,
      applications,
      assessments,
      skillsCatalogue,
      profileStrength,
      history: baseMessages,
    });

    if (streamCancelRef.current) return;

    const fullText = reply.text || '';
    const tokens = fullText.split(/(\s+)/);
    let cursor = 0;

    const step = () => {
      if (streamCancelRef.current) return;
      cursor = Math.min(tokens.length, cursor + 3);
      const partial = tokens.slice(0, cursor).join('');
      const finished = cursor >= tokens.length;

      setMessages((prev) =>
        prev.map((m) =>
          m.id === aiMsgId
            ? {
                ...m,
                text: partial,
                streaming: !finished,
                actionLabel: finished ? reply.actionLabel : undefined,
                actionTab: finished ? reply.actionTab : undefined,
                followUps: finished ? reply.followUps : undefined,
              }
            : m
        )
      );

      if (!finished) {
        streamTimerRef.current = window.setTimeout(step, 20);
      } else {
        setIsStreaming(false);
        speakText(fullText);
      }
    };

    step();
  };

  const sendMessage = async (text) => {
    const trimmed = (text || '').trim();
    if ((!trimmed && attachedFiles.length === 0) || isStreaming) return;

    if (trimmed.toLowerCase() === '/clear') {
      setInputValue('');
      handleReset();
      return;
    }

    if (trimmed.toLowerCase() === '/studio') {
      setInputValue('');
      if (isAuthenticated && onNavigateTab) {
        onNavigateTab('ai-studio');
        setIsOpen(false);
      } else {
        addToast?.('Create an account to open the full ChatGPT AI Studio.', 'info');
      }
      return;
    }

    msgCounterRef.current += 1;
    const filesSnapshot = [...attachedFiles];
    const nowTime = new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit' }).format();
    const userMsg = {
      id: `user-${msgCounterRef.current}`,
      sender: 'user',
      timestamp: nowTime,
      text: trimmed || `Analyze attached file: ${filesSnapshot.map((f) => f.name).join(', ')}`,
      attachments: filesSnapshot.map((f) => f.name),
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInputValue('');
    setAttachedFiles([]);

    await runStreamReply(userMsg.text, filesSnapshot, nextMessages);
  };

  const handleRegenerate = async (aiMsgId) => {
    if (isStreaming) return;
    const idx = messages.findIndex((m) => m.id === aiMsgId);
    if (idx <= 0) return;

    let userIdx = idx - 1;
    while (userIdx >= 0 && messages[userIdx].sender !== 'user') userIdx -= 1;
    if (userIdx < 0) return;

    const baseMessages = messages.slice(0, idx);
    await runStreamReply(messages[userIdx].text, [], baseMessages);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  const toggleVoiceInput = () => {
    const SpeechRecognition =
      typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);

    if (!SpeechRecognition) {
      addToast?.('Voice input is not supported in this browser. Try Chrome or Edge.', 'info');
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        setInputValue((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
      addToast?.('Could not capture voice input. Please check microphone permissions.', 'error');
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  };

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text.replace(/\*\*/g, ''));
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      addToast?.('Unable to copy message.', 'error');
    }
  };

  const handleExportChat = () => {
    const content = messages
      .map((m) => `[${m.timestamp || ''}] ${m.sender === 'user' ? 'You' : 'Milo (SkillMatch AI)'}: ${m.text.replace(/\*\*/g, '')}`)
      .join('\n\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `milo-ai-chat-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    addToast?.('Chat transcript exported!', 'success');
  };

  // Render inline bold, code, and fenced code blocks cleanly
  const renderFormattedText = (text) => {
    const blocks = (text || '').split(/(```[\s\S]*?```)/g);
    return blocks.map((block, bIdx) => {
      if (block.startsWith('```') && block.endsWith('```')) {
        const inner = block.replace(/^```[a-zA-Z0-9_-]*\n?/, '').replace(/```$/, '').trim();
        return (
          <pre
            key={bIdx}
            className="my-1.5 p-2.5 rounded-xl bg-slate-900 text-slate-100 font-mono text-[11px] overflow-x-auto whitespace-pre-wrap"
          >
            {inner}
          </pre>
        );
      }

      const parts = block.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
      return (
        <span key={bIdx}>
          {parts.map((part, idx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={idx} className="font-bold text-slate-900">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            if (part.startsWith('`') && part.endsWith('`')) {
              return (
                <code key={idx} className="px-1 py-0.5 rounded bg-slate-100 text-[#0A3A82] font-mono text-[11px]">
                  {part.slice(1, -1)}
                </code>
              );
            }
            return <span key={idx}>{part}</span>;
          })}
        </span>
      );
    });
  };

  const positionClass = !isAuthenticated ? 'bottom-7 left-5 sm:left-8' : 'bottom-5 right-5';
  const drawerSizeClass = isExpanded
    ? 'w-[355px] sm:w-[490px] h-[590px]'
    : 'w-[330px] sm:w-[400px] h-[500px]';

  return (
    <div className={`fixed ${positionClass} z-50 flex flex-col ${!isAuthenticated ? 'items-start' : 'items-end'}`}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={`mb-3 ${drawerSizeClass} max-h-[calc(100vh-6.5rem)] bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-200/90 flex flex-col overflow-hidden transition-[width,height] duration-200`}
          >
            {/* Header */}
            <div className="px-3.5 py-2.5 bg-gradient-to-r from-[#1a73e8] via-[#6d28d9] to-[#c026d3] text-white shrink-0">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <motion.div
                    animate={{ y: [0, -2, 0] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-9 h-9 rounded-xl bg-slate-950/60 border border-cyan-400/30 flex items-center justify-center relative overflow-hidden shrink-0"
                  >
                    <Bot3DIcon size={36} showWave={true} />
                    <span className="absolute bottom-0.5 right-0.5 w-2 h-2 rounded-full bg-emerald-400 border border-[#1a73e8] animate-pulse" />
                  </motion.div>
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-sm font-extrabold leading-tight flex items-center gap-1.5">
                      <span>Milo AI</span>
                      <span className="px-1.5 py-0.5 rounded-md bg-white/20 border border-white/30 text-[9px] font-bold text-white uppercase tracking-wider">
                        Gemini 2.5
                      </span>
                      <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    </h3>
                    <p className="text-[10px] text-blue-100/90 font-medium truncate">
                      {isStreaming ? 'Thinking & generating...' : isListening ? 'Listening...' : '10-in-1 Career Intelligence'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-0.5 shrink-0">
                  {isAuthenticated && onNavigateTab && (
                    <button
                      type="button"
                      onClick={() => {
                        onNavigateTab('ai-studio');
                        setIsOpen(false);
                      }}
                      className="px-2 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-[10px] font-bold text-cyan-100 transition-colors cursor-pointer mr-0.5"
                      title="Open Full ChatGPT Workspace"
                    >
                      Full Chat
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      const next = !voiceOutputEnabled;
                      setVoiceOutputEnabled(next);
                      if (!next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                        window.speechSynthesis.cancel();
                      }
                    }}
                    className={`p-1.5 rounded-lg hover:bg-white/15 transition-colors cursor-pointer ${
                      voiceOutputEnabled ? 'text-cyan-300 bg-white/10' : 'text-blue-100 hover:text-white'
                    }`}
                    title={voiceOutputEnabled ? 'Mute voice replies' : 'Read replies aloud'}
                    aria-label="Toggle voice output"
                  >
                    {voiceOutputEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={handleExportChat}
                    className="p-1.5 rounded-lg hover:bg-white/15 text-blue-100 hover:text-white transition-colors cursor-pointer"
                    title="Export chat transcript"
                    aria-label="Export chat"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsExpanded((prev) => !prev)}
                    className="p-1.5 rounded-lg hover:bg-white/15 text-blue-100 hover:text-white transition-colors cursor-pointer hidden sm:inline-flex"
                    title={isExpanded ? 'Compact view' : 'Expand view'}
                    aria-label="Toggle expand"
                  >
                    {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="p-1.5 rounded-lg hover:bg-white/15 text-blue-100 hover:text-white transition-colors cursor-pointer"
                    title="New chat"
                    aria-label="Clear chat"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-lg hover:bg-white/15 text-blue-100 hover:text-white transition-colors cursor-pointer"
                    title="Close chat"
                    aria-label="Close chat"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Assistant Persona Selector */}
              <div className="mt-2 flex items-center gap-1 bg-black/20 p-0.5 rounded-xl">
                {ASSISTANT_MODES.map((modeItem) => {
                  const Icon = modeItem.icon;
                  const active = assistantMode === modeItem.id;
                  return (
                    <button
                      key={modeItem.id}
                      type="button"
                      onClick={() => setAssistantMode(modeItem.id)}
                      className={`relative flex-1 flex items-center justify-center gap-1 py-1 px-2 rounded-lg text-[10px] font-bold transition-colors cursor-pointer ${
                        active ? 'text-[#0A3A82]' : 'text-blue-100/85 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="milo-mode-pill"
                          transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                          className="absolute inset-0 bg-white rounded-lg shadow-xs"
                        />
                      )}
                      <Icon className="w-3 h-3 relative z-10" />
                      <span className="relative z-10">{modeItem.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Messages Area */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-slate-50/70"
            >
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                const feedback = feedbackById[msg.id];
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    className={`flex items-start gap-2 ${isUser ? 'flex-row-reverse' : ''}`}
                  >
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                        isUser
                          ? 'bg-[#0A3A82] text-white'
                          : 'bg-gradient-to-br from-amber-100 to-blue-100 text-[#0A3A82] border border-blue-200/70'
                      }`}
                    >
                      {isUser ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                    </div>

                    <div className="max-w-[83%] flex flex-col gap-1">
                      {Array.isArray(msg.attachments) && msg.attachments.length > 0 && (
                        <div className="flex flex-wrap gap-1 justify-end">
                          {msg.attachments.map((fName) => (
                            <span
                              key={fName}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-200 text-slate-700 text-[10px] font-semibold"
                            >
                              <FileText className="w-2.5 h-2.5" />
                              <span>{fName}</span>
                            </span>
                          ))}
                        </div>
                      )}

                      <div
                        className={`rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line shadow-xs ${
                          isUser
                            ? 'bg-[#0A3A82] text-white rounded-tr-sm'
                            : 'bg-white text-slate-700 border border-slate-200/80 rounded-tl-sm'
                        }`}
                      >
                        <div>
                          {isUser
                            ? msg.text
                            : msg.text
                              ? renderFormattedText(msg.text)
                              : (
                                <span className="inline-flex items-center gap-1 py-0.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#0A3A82]/70 animate-bounce" />
                                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-bounce [animation-delay:0.15s]" />
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#0A3A82]/70 animate-bounce [animation-delay:0.3s]" />
                                </span>
                              )}
                        </div>

                        {msg.actionLabel && msg.actionTab && onNavigateTab && (
                          <button
                            type="button"
                            onClick={() => {
                              onNavigateTab(msg.actionTab);
                              setIsOpen(false);
                            }}
                            className="mt-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-50 hover:bg-brand-100 text-[#0A3A82] font-bold text-[11px] border border-brand-200 transition-colors cursor-pointer"
                          >
                            <span>{msg.actionLabel}</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>

                      {/* Metadata & Message Actions */}
                      <div className={`flex items-center gap-2 px-1 text-[10px] text-slate-400 ${isUser ? 'justify-end' : 'justify-between'}`}>
                        <span>{msg.timestamp || 'Just now'}</span>
                        {!isUser && !msg.streaming && msg.text && (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleCopy(msg.id, msg.text)}
                              className="p-0.5 hover:text-slate-700 transition-colors cursor-pointer"
                              title="Copy reply"
                              aria-label="Copy reply"
                            >
                              {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                            </button>
                            {msg.id !== 'welcome' && !msg.id.startsWith('welcome-reset-') && (
                              <button
                                type="button"
                                onClick={() => handleRegenerate(msg.id)}
                                className="p-0.5 hover:text-slate-700 transition-colors cursor-pointer"
                                title="Regenerate reply"
                                aria-label="Regenerate reply"
                              >
                                <RefreshCw className="w-3 h-3" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => setFeedbackById((prev) => ({ ...prev, [msg.id]: 'up' }))}
                              className={`p-0.5 transition-colors cursor-pointer ${feedback === 'up' ? 'text-emerald-600' : 'hover:text-slate-700'}`}
                              title="Helpful"
                              aria-label="Helpful"
                            >
                              <ThumbsUp className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setFeedbackById((prev) => ({ ...prev, [msg.id]: 'down' }))}
                              className={`p-0.5 transition-colors cursor-pointer ${feedback === 'down' ? 'text-rose-500' : 'hover:text-slate-700'}`}
                              title="Not helpful"
                              aria-label="Not helpful"
                            >
                              <ThumbsDown className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Dynamic Follow-up Chips */}
                      {!isUser && !msg.streaming && Array.isArray(msg.followUps) && msg.followUps.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-0.5">
                          {msg.followUps.map((f) => (
                            <motion.button
                              key={f}
                              type="button"
                              whileHover={{ scale: 1.04, y: -1 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => sendMessage(f)}
                              className="px-2 py-0.5 rounded-full bg-blue-50/90 hover:bg-blue-100 text-[#0A3A82] border border-blue-200/70 text-[10px] font-semibold transition-colors cursor-pointer"
                            >
                              {f}
                            </motion.button>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Slash Command Menu */}
            <AnimatePresence>
              {matchingCommands.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.15 }}
                  className="px-2.5 py-1.5 bg-slate-900 text-slate-100 border-t border-slate-700 max-h-36 overflow-y-auto shrink-0"
                >
                  <div className="text-[10px] font-bold text-cyan-300 uppercase tracking-wider px-1.5 pb-1 flex items-center gap-1">
                    <Terminal className="w-3 h-3" />
                    <span>Slash Commands</span>
                  </div>
                  {matchingCommands.map((item) => (
                    <button
                      key={item.cmd}
                      type="button"
                      onClick={() => sendMessage(item.cmd)}
                      className="w-full text-left px-2 py-1 rounded-lg hover:bg-white/10 flex items-center justify-between text-[11px] cursor-pointer transition-colors"
                    >
                      <span className="font-mono font-bold text-cyan-300">{item.cmd}</span>
                      <span className="text-slate-300 truncate ml-2">{item.desc}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick Suggestion Chips */}
            <div className="px-3 py-2 bg-white border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto shrink-0">
              {prompts.map((prompt) => (
                <motion.button
                  key={prompt}
                  type="button"
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => sendMessage(prompt)}
                  className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-[#0A3A82] border border-slate-200/80 hover:border-blue-200 text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer"
                >
                  {prompt}
                </motion.button>
              ))}
            </div>

            {/* Attached files strip */}
            {attachedFiles.length > 0 && (
              <div className="px-3 py-1.5 bg-slate-50 border-t border-slate-100 flex flex-wrap gap-1.5 shrink-0">
                {attachedFiles.map((f, idx) => (
                  <span
                    key={`${f.name}-${idx}`}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-700"
                  >
                    <FileText className="w-3 h-3 text-[#0A3A82]" />
                    <span className="max-w-[140px] truncate">{f.name}</span>
                    <button
                      type="button"
                      onClick={() => setAttachedFiles((prev) => prev.filter((_, i) => i !== idx))}
                      className="text-slate-400 hover:text-rose-500 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-1.5 shrink-0"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.txt,.md,.doc,.docx"
                className="hidden"
                onChange={(e) => {
                  const files = Array.from(e.target.files || []);
                  if (files.length > 0) setAttachedFiles((prev) => [...prev, ...files]);
                  e.target.value = '';
                }}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="p-2 rounded-xl border bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200 transition-colors cursor-pointer shrink-0"
                title="Attach resume or file"
                aria-label="Attach file"
              >
                <Paperclip className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={toggleVoiceInput}
                className={`p-2 rounded-xl border transition-colors cursor-pointer shrink-0 ${
                  isListening
                    ? 'bg-rose-500 text-white border-rose-500 animate-pulse'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
                }`}
                title={isListening ? 'Stop voice input' : 'Voice input'}
                aria-label="Toggle voice input"
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask Milo or type / ..."
                className="flex-1 px-3 py-2 text-xs rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#0A3A82] focus:ring-2 focus:ring-[#0A3A82]/10 outline-none text-slate-800 placeholder-slate-400 min-w-0"
              />
              {isStreaming ? (
                <button
                  type="button"
                  onClick={stopStreaming}
                  className="p-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white transition-colors cursor-pointer shrink-0"
                  aria-label="Stop generating"
                  title="Stop generating"
                >
                  <Square className="w-4 h-4 fill-current" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!inputValue.trim() && attachedFiles.length === 0}
                  className="p-2 rounded-xl bg-[#0A3A82] hover:bg-[#082d66] disabled:opacity-40 text-white transition-colors cursor-pointer shrink-0"
                  aria-label="Send message"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
              )}
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating 3D Chatbot Launcher Button */}
      <motion.button
        type="button"
        animate={isOpen ? { y: 0, rotate: 0 } : { y: [0, -6, 0], rotate: [0, 0.8, -0.8, 0] }}
        transition={isOpen ? { duration: 0.2 } : { duration: 3.0, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.07, y: -4 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative group flex items-center gap-3 pl-2 pr-5 py-2 rounded-full bg-gradient-to-r from-[#090d16] via-[#0f172a] to-[#1e1b4b] text-white font-bold text-sm sm:text-base shadow-[0_14px_36px_-6px_rgba(6,182,212,0.52)] border border-cyan-400/45 hover:border-cyan-300/80 transition-all cursor-pointer"
        aria-label="Toggle Milo AI Chat"
      >
        {!isOpen && (
          <span className="pointer-events-none absolute -inset-1.5 rounded-full bg-cyan-400/25 blur-md opacity-75 group-hover:opacity-100 transition-opacity" />
        )}
        <div className="relative w-16 h-16 rounded-full bg-slate-950/90 border-2 border-cyan-400/45 flex items-center justify-center overflow-hidden shadow-inner shrink-0">
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.span
                key="close-icon"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                <X className="w-6 h-6 text-cyan-300" />
              </motion.span>
            ) : (
              <motion.span
                key="bot-icon"
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.85, opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                <Bot3DIcon size={64} showWave={true} />
              </motion.span>
            )}
          </AnimatePresence>
          {!isOpen && (
            <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          )}
        </div>
        <span className="relative bg-gradient-to-r from-cyan-200 via-white to-purple-200 bg-clip-text text-transparent font-extrabold">
          {isOpen ? 'Close Milo' : 'Ask Milo AI'}
        </span>
      </motion.button>
    </div>
  );
}
