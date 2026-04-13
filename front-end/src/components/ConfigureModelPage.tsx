import { ArrowLeft, Sparkles, Copy, Check } from 'lucide-react';
import type { AgentModels, AgentRole } from '../App';
import { MODEL_OPTIONS, type AIModel } from '../config/models';
import { useState } from 'react';

interface ConfigureModelPageProps {
  agentModels: AgentModels;
  onAgentModelChange: (role: AgentRole, model: AIModel) => void;
  onBackToDashboard: () => void;
}

const AI_MODELS: { id: AIModel; name: string; description: string; apiName?: string }[] = MODEL_OPTIONS.map(option => ({
  id: option.id,
  name: option.name,
  description: option.description,
  apiName: option.apiName
}));

const AGENT_ROWS: { role: AgentRole; label: string; description: string }[] = [
  { role: 'primary', label: 'Primary Model', description: 'Main reasoning model' },
  { role: 'orchestrator', label: 'Orchestrator', description: 'Agent coordinator' },
  { role: 'internal_rag', label: 'Internal RAG', description: 'Document retrieval tool' },
  { role: 'web_search', label: 'Web Search', description: 'Online search tool' }
];

export function ConfigureModelPage({ agentModels, onAgentModelChange, onBackToDashboard }: ConfigureModelPageProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (e: React.MouseEvent, command: string, id: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(command);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-[1500px] mx-auto space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <Sparkles className="size-3.5" />
            Model setup
          </p>
          <h2 className="text-3xl font-semibold">Configure Model</h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Launch or select the target model. You can copy the run command for your local terminal.
          </p>
        </div>

        <button
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-2 self-start rounded-lg border border-border bg-card px-4 py-2 text-sm transition-colors hover:bg-accent"
        >
          <ArrowLeft className="size-4" />
          Back to Dashboard
        </button>
      </div>

      <div className="grid gap-6 xl:grid-cols-4 lg:grid-cols-2">
        {AGENT_ROWS.map(({ role, label, description }) => (
          <section key={role} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div className="space-y-1.5 border-b border-border pb-4">
              <p className="text-lg font-semibold">{label}</p>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>

            <div className="mt-5 space-y-2">
              {AI_MODELS.map(model => {
                const isActive = agentModels[role] === model.id;
                const command = `ollama run ${model.apiName || model.id}`;
                const isCopied = copiedId === `${role}-${model.id}`;

                return (
                  <button
                    key={`${role}-${model.id}`}
                    onClick={() => onAgentModelChange(role, model.id)}
                    className={`group w-full rounded-2xl p-4 text-left transition-all duration-200 border ${
                      isActive
                        ? 'border-primary shadow-sm bg-primary/[0.02]'
                        : 'border-transparent hover:bg-accent/40 hover:shadow-sm hover:border-border'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {/* Left Icon Block */}
                      <div className="shrink-0 mt-0.5">
                        <div className={`flex w-12 h-12 items-center justify-center rounded-xl font-bold text-lg shadow-sm border ${
                           isActive 
                             ? 'bg-primary/10 border-primary/20 text-primary' 
                             : 'bg-background border-border text-foreground hover:bg-accent'
                        }`}>
                          {model.name.charAt(0)}
                        </div>
                      </div>

                      {/* Content Right Block */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm font-semibold truncate text-foreground">{model.name}</p>
                          {isActive && <span className="shrink-0 rounded-full bg-primary px-2 py-0.5 text-[10px] uppercase tracking-wider font-bold text-primary-foreground">Active</span>}
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground line-clamp-1">{model.description}</p>

                        {/* Command Copy Block (similar to Ollama UI screenshot) */}
                        <div 
                          className="mt-3 flex items-center justify-between gap-2 rounded-lg bg-accent/60 p-2.5 font-mono text-xs text-muted-foreground border border-border/50 group-hover:bg-background transition-colors"
                          onClick={(e) => handleCopy(e, command, `${role}-${model.id}`)}
                        >
                           <span className="truncate opacity-80">{command}</span>
                           <div className="shrink-0 p-1 hover:text-foreground hover:bg-muted border border-transparent hover:border-border rounded transition-colors" title="Copy command">
                             {isCopied ? <Check className="size-3.5 text-green-500" /> : <Copy className="size-3.5" />}
                           </div>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
