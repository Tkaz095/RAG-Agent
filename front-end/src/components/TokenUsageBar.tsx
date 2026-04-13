import { Activity, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { MODEL_COLORS, MODEL_LABELS, MODEL_LIMITS, MODEL_PRICING, type AIModel } from '../config/models';

interface TokenUsage {
  model: AIModel;
  inputTokens: number;
  outputTokens: number;
}

interface TokenUsageBarProps {
  tokenUsage: TokenUsage[];
}

function calculateCost(model: AIModel, inputTokens: number, outputTokens: number): number {
  const pricing = MODEL_PRICING[model];
  return (inputTokens / 1000000 * pricing.input) + (outputTokens / 1000000 * pricing.output);
}

export function TokenUsageBar({ tokenUsage }: TokenUsageBarProps) {
  const totalCost = tokenUsage.reduce((sum, usage) =>
    sum + calculateCost(usage.model, usage.inputTokens, usage.outputTokens), 0
  );
  const hasUsage = tokenUsage.some(u => u.inputTokens > 0 || u.outputTokens > 0);

  return (
    <div className="bg-card rounded-xl border border-border p-6 max-h-[70vh] overflow-hidden flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="size-5 text-primary" />
        <h2 className="text-lg font-semibold">Token Usage</h2>
      </div>

      <div className="overflow-y-auto pr-1 flex-1 min-h-0">
        {tokenUsage.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground">
            <TrendingUp className="size-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No token usage yet</p>
            <p className="text-xs mt-1">Start asking questions to track usage</p>
          </div>
        ) : (
          <div className="space-y-4">
            {tokenUsage.map((usage) => {
              const totalTokens = usage.inputTokens + usage.outputTokens;
              const limit = MODEL_LIMITS[usage.model];
              const percentage = Math.min((totalTokens / limit) * 100, 100);
              const color = MODEL_COLORS[usage.model];
              const cost = calculateCost(usage.model, usage.inputTokens, usage.outputTokens);

              return (
                <div key={usage.model} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{MODEL_LABELS[usage.model]}</span>
                    <span className="text-xs text-muted-foreground">
                      {totalTokens.toLocaleString()} / {limit.toLocaleString()}
                    </span>
                  </div>

                  <div className="h-2 bg-accent rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                      className={`h-full ${color}`}
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-3">
                      <span>In: {usage.inputTokens.toLocaleString()}</span>
                      <span>Out: {usage.outputTokens.toLocaleString()}</span>
                    </div>
                    <span className="font-medium">${cost.toFixed(4)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {hasUsage && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Total Estimated Cost</span>
            <span className="text-lg font-semibold text-primary">${totalCost.toFixed(4)}</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Based on standard API pricing
          </p>
        </div>
      )}
    </div>
  );
}
