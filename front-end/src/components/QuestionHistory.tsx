import { History, MessageSquare, Plus, Trash2 } from 'lucide-react';
import { Popconfirm } from 'antd';
import { AnimatePresence, motion } from 'motion/react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
}

interface QuestionHistoryProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  onNewConversation: () => void;
  onLoadConversation: (id: string) => void;
  onDeleteConversation: (id: string) => void;
  onClearHistory: () => void;
}

export function QuestionHistory({
  conversations,
  activeConversationId,
  onNewConversation,
  onLoadConversation,
  onDeleteConversation,
  onClearHistory
}: QuestionHistoryProps) {
  return (
    <div className="w-full xl:w-72 self-stretch flex flex-col xl:h-full min-h-0">
      <div className="bg-card rounded-xl border border-border p-4 flex flex-col flex-1 min-h-0">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <History className="size-5 text-primary" />
            <h2 className="text-lg font-semibold">History</h2>
          </div>
          <button
            onClick={onNewConversation}
            className="p-2 rounded-lg hover:bg-accent transition-colors"
            title="New conversation"
          >
            <Plus className="size-5" />
          </button>
        </div>

        {conversations.length > 0 && (
          <Popconfirm
          placement='right'
            title="Clear all chat history?"
            description="This will remove every saved conversation from the sidebar."
            okText="Clear"
            cancelText="Cancel"
            okButtonProps={{ danger: true }}
            onConfirm={onClearHistory}
          >
            <button className="w-full text-sm text-destructive hover:bg-destructive/10 px-3 py-2 rounded-lg transition-colors mb-4 flex items-center gap-2 justify-center">
              <Trash2 className="size-4" />
              Clear All History
            </button>
          </Popconfirm>
        )}

        <div className="space-y-2 overflow-y-auto flex-1 min-h-0">
          {conversations.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <MessageSquare className="size-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No conversations yet</p>
              <p className="text-xs mt-1">Start asking questions to see history</p>
            </div>
          ) : (
            <AnimatePresence>
              {conversations.map((conversation) => (
                <motion.div
                  key={conversation.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className={`group relative p-3 rounded-lg cursor-pointer transition-all ${
                    activeConversationId === conversation.id
                      ? 'bg-primary/10 border border-primary'
                      : 'bg-accent/50 hover:bg-accent border border-transparent'
                  }`}
                  onClick={() => onLoadConversation(conversation.id)}
                >
                  <div className="flex items-start gap-2">
                    <MessageSquare className="size-4 text-primary mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium overflow-hidden [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical] mb-1">
                        {conversation.title}
                      </p>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-muted-foreground">
                          {conversation.messages.length} messages
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(conversation.createdAt).toLocaleDateString([], {
                            month: 'short',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                  <Popconfirm
                    placement='right'
                    title="Delete this chat?"
                    description="This will permanently remove the conversation from history."
                    okText="Delete"
                    cancelText="Cancel"
                    okButtonProps={{ danger: true }}
                    onConfirm={() => onDeleteConversation(conversation.id)}
                  >
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="absolute top-2 right-2 p-1.5 rounded opacity-0 group-hover:opacity-100 hover:bg-destructive/10 transition-all"
                    >
                      <Trash2 className="size-3.5 text-destructive" />
                    </button>
                  </Popconfirm>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}
