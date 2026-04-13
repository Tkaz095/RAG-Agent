import { Bot, Send, Sparkles, User } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { AgentModels } from '../App';
import { MODEL_LABELS } from '../config/models';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  sources?: unknown[];
}

interface ChatInterfaceProps {
  messages: Message[];
  onSendMessage: (message: string) => void;
  agentModels: AgentModels;
  notice?: string | null;
  onDismissNotice?: () => void;
  isLoading?: boolean;
}

export function ChatInterface({ messages, onSendMessage, agentModels, notice, onDismissNotice, isLoading }: ChatInterfaceProps) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const prevMessagesLength = useRef(messages.length);

  useEffect(() => {
    prevMessagesLength.current = messages.length;

    const scrollToBottom = () => {
      if (messagesEndRef.current) {
        try {
          messagesEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
        } catch {
          messagesEndRef.current.scrollIntoView();
        }
      }
    };

    requestAnimationFrame(() => {
      setTimeout(scrollToBottom, 100);
    });
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-card rounded-xl border border-border overflow-hidden h-full min-h-0">
      <div className="border-b border-border px-6 py-4 bg-accent/30">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Ask Questions</h2>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <p className="text-sm text-muted-foreground mr-2">
                Active Agents:
              </p>
              <div className="flex items-center gap-1 text-xs bg-primary/10 text-primary px-2 py-1 rounded-md border border-primary/20">
                <Sparkles className="size-3" />
                Primary: {MODEL_LABELS[agentModels.primary] || agentModels.primary}
              </div>
              <div className="flex items-center gap-1 text-xs bg-secondary/50 text-secondary-foreground px-2 py-1 rounded-md border border-border/50">
                Orchestrator: {MODEL_LABELS[agentModels.orchestrator] || agentModels.orchestrator}
              </div>
              <div className="flex items-center gap-1 text-xs bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 px-2 py-1 rounded-md border border-indigo-200 dark:border-indigo-800">
                RAG: {MODEL_LABELS[agentModels.internal_rag] || agentModels.internal_rag}
              </div>
              <div className="flex items-center gap-1 text-xs bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-1 rounded-md border border-emerald-200 dark:border-emerald-800">
                Web: {MODEL_LABELS[agentModels.web_search] || agentModels.web_search}
              </div>
            </div>
          </div>
          {/* {messages.length > 0 && (
            <div className="text-xs bg-secondary/50 text-secondary-foreground px-3 py-1.5 rounded-full">
              {messages.length} messages
            </div>
          )} */}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {notice && (
          <div className="flex items-center justify-between rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <span>{notice}</span>
            {onDismissNotice && (
              <button
                type="button"
                onClick={onDismissNotice}
                className="rounded-md px-2 py-1 text-xs font-medium text-amber-900 hover:bg-amber-100"
              >
                Dong
              </button>
            )}
          </div>
        )}
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center max-w-md">
              <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Bot className="size-8 text-primary" />
              </div>
              <h3 className="text-lg font-medium mb-2">Ready to Answer</h3>
              <p className="text-sm text-muted-foreground">
                Upload documents and ask questions to get AI-powered answers based on your content.
              </p>
              <div className="mt-6 grid gap-2">
                <button
                  onClick={() => onSendMessage('What are the main topics covered in the documents?')}
                  className="text-sm px-4 py-2 rounded-lg bg-accent hover:bg-accent/70 transition-colors text-left"
                >
                  What are the main topics covered?
                </button>
                <button
                  onClick={() => onSendMessage('Can you summarize the key points?')}
                  className="text-sm px-4 py-2 rounded-lg bg-accent hover:bg-accent/70 transition-colors text-left"
                >
                  Summarize the key points
                </button>
                <button
                  onClick={() => onSendMessage('Find all mentions of important concepts')}
                  className="text-sm px-4 py-2 rounded-lg bg-accent hover:bg-accent/70 transition-colors text-left"
                >
                  Find important concepts
                </button>
              </div>
            </div>
          </div>
        ) : (
          <AnimatePresence>
            {messages.map((message, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.role === 'assistant' && (
                  <div className="size-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <Bot className="size-5 text-primary-foreground" />
                  </div>
                )}
                <div
                  className={`max-w-[70%] rounded-lg px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-accent'
                  }`}
                >
                  {message.role === 'user' ? (
                    <p className="text-sm leading-relaxed whitespace-pre-wrap flex-1">{message.content}</p>
                  ) : (
                    <div className="text-sm leading-relaxed break-words markdown-content [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&>p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-3 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-3 [&_li]:mb-1 [&_strong]:font-bold [&_em]:italic [&_code]:bg-muted-foreground/20 [&_code]:px-1 [&_code]:py-0.5 [&_code]:rounded [&_code]:font-mono [&_code]:text-[13px] [&_pre]:bg-muted-foreground/10 [&_pre]:p-3 [&_pre]:rounded-lg [&_pre]:mb-3 [&_pre]:overflow-x-auto [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-primary/80 [&_blockquote]:border-l-4 [&_blockquote]:border-muted-foreground/30 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-muted-foreground">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {message.content}
                      </ReactMarkdown>
                    </div>
                  )}

                  {message.role === 'assistant' && message.sources && message.sources.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-border/20">
                      <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">Nguồn tài liệu ({message.sources.length}):</p>
                      <ul className="text-xs text-muted-foreground space-y-1.5 flex flex-col gap-1">
                        {message.sources.map((source, idx) => (
                          <li key={idx} className="bg-background/50 px-2 py-1.5 rounded border border-border/50 break-words">
                            {typeof source === 'string' 
                              ? source 
                              : source && typeof source === 'object'
                                ? (((source as Record<string, unknown>).name as string) || ((source as Record<string, unknown>).title as string) || JSON.stringify(source))
                                : JSON.stringify(source)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <p className={`text-xs mt-2 ${
                    message.role === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'
                  }`}>
                    {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                {message.role === 'user' && (
                  <div className="size-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                    <User className="size-5 text-secondary-foreground" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        )}

        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-3"
          >
            <div className="size-8 rounded-full bg-primary flex items-center justify-center">
              <Bot className="size-5 text-primary-foreground" />
            </div>
            <div className="bg-accent rounded-lg px-4 py-3">
              <div className="flex gap-1">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                  className="size-2 rounded-full bg-muted-foreground"
                />
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                  className="size-2 rounded-full bg-muted-foreground"
                />
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                  className="size-2 rounded-full bg-muted-foreground"
                />
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="border-t border-border p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question about your documents..."
            className="flex-1 px-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <Send className="size-5" />
          </button>
        </div>
      </form>
    </div>
  );
}
