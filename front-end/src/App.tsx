import { useEffect, useState } from 'react';
import { ConfigureModelPage } from './components/ConfigureModelPage';
import { ChatInterface } from './components/ChatInterface';
import { DocumentUpload } from './components/DocumentUpload';
import { Header } from './components/Header';
import { ModelComparisonTable } from './components/ModelComparisonTable';
import { QuestionHistory } from './components/QuestionHistory';
import { SourceFilesPage } from './components/SourceFilesPage';
import { parseFile, type FileType } from './utils/fileParser';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { MODEL_OPTIONS, type AIModel } from './config/models';

interface Conversation {
  id: string;
  title: string;
  messages: Array<{ role: 'user' | 'assistant'; content: string; timestamp: Date; sources?: unknown[] }>;
  createdAt: Date;
}

export type AgentRole = 'primary' | 'orchestrator' | 'internal_rag' | 'web_search';

export interface AgentModels {
  primary: AIModel;
  orchestrator: AIModel;
  internal_rag: AIModel;
  web_search: AIModel;
}

export interface TokenUsage {
  model: AIModel;
  inputTokens: number;
  outputTokens: number;
}

export interface SourceFile {
  id: string;
  name: string;
  path: string;
  description?: string;
  enabled: boolean;
  origin: 'default' | 'custom';
  createdAt: string;
}

export type AppView = 'dashboard' | 'comparison' | 'configure-model' | 'source-files';

const SOURCE_FILES_STORAGE_KEY = 'ortt:source-files';

const DEFAULT_SOURCE_FILES: SourceFile[] = [
  {
    id: 'seed-1',
    name: 'Company Sales Playbook',
    path: 'mock-data/sales-playbook-2026.pdf',
    description: 'Baseline sales process and objection handling content.',
    enabled: true,
    origin: 'default',
    createdAt: '2026-04-01T08:00:00.000Z'
  },
  {
    id: 'seed-2',
    name: 'Pricing Policy',
    path: 'mock-data/pricing-policy-v3.docx',
    description: 'Official pricing and discount guardrails.',
    enabled: true,
    origin: 'default',
    createdAt: '2026-04-01T08:05:00.000Z'
  },
  {
    id: 'seed-3',
    name: 'FAQ Archive',
    path: 'mock-data/customer-faq.xlsx',
    description: 'Frequently asked product and onboarding questions.',
    enabled: false,
    origin: 'default',
    createdAt: '2026-04-01T08:10:00.000Z'
  }
];

export default function App() {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';
  const [documents, setDocuments] = useState<Array<{ id: string; name: string; content: string; fileType: FileType; uploadedAt: Date }>>([]);
  const [selectedDocumentIds, setSelectedDocumentIds] = useState<string[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string; timestamp: Date; sources?: unknown[] }>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [agentModels, setAgentModels] = useState<AgentModels>({
    primary: 'gemma-3-12b',
    orchestrator: 'gemma-3-12b',
    internal_rag: 'gemma-3-12b',
    web_search: 'gemma-3-12b'
  });
  const [isDocumentsOpen, setIsDocumentsOpen] = useState(true);
  const [tokenUsage, setTokenUsage] = useState<TokenUsage[]>(
    MODEL_OPTIONS.map(option => ({ model: option.id, inputTokens: 0, outputTokens: 0 }))
  );
  const [tokenNotice, setTokenNotice] = useState<string | null>(null);
  const [sourceFiles, setSourceFiles] = useState<SourceFile[]>(() => {
    try {
      const raw = localStorage.getItem(SOURCE_FILES_STORAGE_KEY);
      if (!raw) {
        return DEFAULT_SOURCE_FILES;
      }

      const parsed = JSON.parse(raw) as SourceFile[];
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_SOURCE_FILES;
    } catch {
      return DEFAULT_SOURCE_FILES;
    }
  });

  useEffect(() => {
    localStorage.setItem(SOURCE_FILES_STORAGE_KEY, JSON.stringify(sourceFiles));
  }, [sourceFiles]);

  const handleDocumentUpload = async (file: File) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch(`${apiBaseUrl}/files/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }
      const data = await response.json();

      const parsed = await parseFile(file);
      const documentId = data.filename || data.id || Math.random().toString(36).substr(2, 9);
      const newDoc = {
        id: documentId,
        name: file.name,
        content: parsed.content,
        fileType: parsed.type,
        uploadedAt: new Date()
      };
      setDocuments(prev => [...prev, newDoc]);
      setSelectedDocumentIds(prev => (prev.includes(documentId) ? prev : [...prev, documentId]));
    } catch (error) {
      console.error('Error handling file upload:', error);
      alert('Failed to process file. Please ensure it is a valid format (e.g., PDF).');
    }
  };

  const handleDeleteDocument = (id: string) => {
    setDocuments(prev => prev.filter(doc => doc.id !== id));
    setSelectedDocumentIds(prev => prev.filter(docId => docId !== id));
  };

  const handleToggleDocumentSelection = (id: string) => {
    setSelectedDocumentIds(prev =>
      prev.includes(id) ? prev.filter(docId => docId !== id) : [...prev, id]
    );
  };

  const estimateTokens = (text: string): number => {
    return Math.ceil(text.length / 4);
  };

  const navigate = useNavigate();
  const location = useLocation();
  const currentView: AppView = location.pathname === '/comparison'
    ? 'comparison'
    : location.pathname === '/configure-model'
      ? 'configure-model'
      : location.pathname === '/source-files'
        ? 'source-files'
        : 'dashboard';

  const updateTokenUsage = (model: AIModel, inputText: string, outputText: string) => {
    const inputTokens = estimateTokens(inputText);
    const outputTokens = estimateTokens(outputText);

    setTokenUsage(prev => prev.map(usage =>
      usage.model === model
        ? {
          ...usage,
          inputTokens: usage.inputTokens + inputTokens,
          outputTokens: usage.outputTokens + outputTokens
        }
        : usage
    ));
  };

  const handleSendMessage = async (question: string) => {
    const userMessage = { role: 'user' as const, content: question, timestamp: new Date() };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setTokenNotice(null);

    let targetConversationId = activeConversationId;
    if (!targetConversationId && updatedMessages.length === 1) {
      let newSessionId = Math.random().toString(36).substring(2, 11);
      try {
        const sessionRes = await fetch(`${apiBaseUrl}/sessions/`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: question.slice(0, 30) })
        });
        if (sessionRes.ok) {
          const sessionData = await sessionRes.json();
          newSessionId = sessionData.session_id || sessionData.id || newSessionId;
        }
      } catch (err) {
        console.error('Error creating session:', err);
      }

      const newConversation: Conversation = {
        id: newSessionId,
        title: question.slice(0, 50) + (question.length > 50 ? '...' : ''),
        messages: updatedMessages,
        createdAt: new Date()
      };
      setConversations(prev => [newConversation, ...prev]);
      setActiveConversationId(newSessionId);
      targetConversationId = newSessionId;
    }

    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: question }),
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();

      const answer = data.answer || "Không có câu trả lời cục bộ từ server.";
      const sources = data.sources || [];

      const assistantMessage = { role: 'assistant' as const, content: answer, timestamp: new Date(), sources };
      const finalMessages = [...updatedMessages, assistantMessage];
      setMessages(finalMessages);

      updateTokenUsage(agentModels.primary, question, answer);

      if (targetConversationId) {
        setConversations(prev => prev.map(conv =>
          conv.id === targetConversationId
            ? { ...conv, messages: finalMessages }
            : conv
        ));
      }
    } catch (error) {
      console.error('Error fetching from backend:', error);
      const errorMessage = { role: 'assistant' as const, content: 'Lỗi kết nối đến backend. Bạn vui lòng kiểm tra lại server (http://localhost:5000/api/chat).', timestamp: new Date() };
      const finalMessagesWithError = [...updatedMessages, errorMessage];
      setMessages(finalMessagesWithError);

      if (targetConversationId) {
        setConversations(prev => prev.map(conv =>
          conv.id === targetConversationId
            ? { ...conv, messages: finalMessagesWithError }
            : conv
        ));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewConversation = () => {
    setMessages([]);
    setActiveConversationId(null);
  };

  const handleLoadConversation = (conversationId: string) => {
    const conversation = conversations.find(c => c.id === conversationId);
    if (conversation) {
      setMessages(conversation.messages);
      setActiveConversationId(conversationId);
    }
  };

  const handleDeleteConversation = (conversationId: string) => {
    setConversations(prev => prev.filter(c => c.id !== conversationId));
    if (activeConversationId === conversationId) {
      setMessages([]);
      setActiveConversationId(null);
    }
  };

  const handleClearHistory = () => {
    setConversations([]);
    setMessages([]);
    setActiveConversationId(null);
  };

  const handleToggleSourceFile = (id: string) => {
    setSourceFiles(prev => prev.map(file =>
      file.id === id ? { ...file, enabled: !file.enabled } : file
    ));
  };

  const handleAddSourceFiles = (files: File[]) => {
    const newSourceFiles: SourceFile[] = files.map(file => ({
      id: Math.random().toString(36).slice(2, 11),
      name: file.name,
      path: `local/${file.name}`,
      description: undefined,
      enabled: true,
      origin: 'custom',
      createdAt: new Date().toISOString()
    }));

    setSourceFiles(prev => [...newSourceFiles, ...prev]);
  };

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      <Header
        tokenUsage={tokenUsage}
        currentView={currentView}
        onOpenComparison={() => navigate('/comparison')}
        onOpenDashboard={() => navigate('/')}
        onOpenConfigureModel={() => navigate('/configure-model')}
        onOpenSourceFiles={() => navigate('/source-files')}
      />
      <div className="flex-1 p-6 min-h-0 overflow-auto">
        <Routes>
          <Route
            path="/"
            element={
              <div className="max-w-[1800px] mx-auto h-full min-h-0">
                <div className="h-full min-h-0 flex flex-col xl:flex-row xl:items-stretch gap-6">
                  <QuestionHistory
                    conversations={conversations}
                    activeConversationId={activeConversationId}
                    onNewConversation={handleNewConversation}
                    onLoadConversation={handleLoadConversation}
                    onDeleteConversation={handleDeleteConversation}
                    onClearHistory={handleClearHistory}
                  />
                  <div className="flex-1 flex flex-col gap-6 min-w-0 xl:h-full xl:min-h-0">
                    {!isDocumentsOpen && (
                      <div className="flex justify-end">
                        <button
                          onClick={() => setIsDocumentsOpen(true)}
                          className="px-3 py-2 rounded-lg border border-border bg-card hover:bg-accent transition-colors text-sm"
                        >
                          Show Documents
                        </button>
                      </div>
                    )}
                    <ChatInterface
                      messages={messages}
                      onSendMessage={handleSendMessage}
                      agentModels={agentModels}
                      notice={tokenNotice}
                      onDismissNotice={() => setTokenNotice(null)}
                      isLoading={isLoading}
                    />
                  </div>
                  {isDocumentsOpen && (
                    <DocumentUpload
                      documents={documents}
                      selectedDocumentIds={selectedDocumentIds}
                      onToggleDocumentSelection={handleToggleDocumentSelection}
                      onUpload={handleDocumentUpload}
                      onDelete={handleDeleteDocument}
                      onClose={() => setIsDocumentsOpen(false)}
                    />
                  )}
                </div>
              </div>
            }
          />
          <Route
            path="/configure-model"
            element={
              <ConfigureModelPage
                agentModels={agentModels}
                onAgentModelChange={(role, model) => {
                  setAgentModels(prev => ({ ...prev, [role]: model }));
                }}
                onBackToDashboard={() => navigate('/')}
              />
            }
          />
          <Route
            path="/comparison"
            element={
              <div className="max-w-[1400px] mx-auto space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">AI Model Comparison</h2>
                  <button
                    onClick={() => navigate('/')}
                    className="px-3 py-2 rounded-lg border border-border bg-card hover:bg-accent transition-colors text-sm"
                  >
                    Back to Dashboard
                  </button>
                </div>
                <ModelComparisonTable />
              </div>
            }
          />
          <Route
            path="/source-files"
            element={
              <SourceFilesPage
                sourceFiles={sourceFiles}
                onToggleSourceFile={handleToggleSourceFile}
                onAddSourceFiles={handleAddSourceFiles}
                onBackToDashboard={() => navigate('/')}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}
