import { Brain, DollarSign, Info, Zap } from 'lucide-react';

export function ModelComparisonTable() {
  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      <div className="px-6 py-4 border-b border-border bg-accent/30">
        <div className="flex items-center gap-2">
          <Info className="size-5 text-primary" />
          <h2 className="text-lg font-semibold">AI Model Comparison</h2>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-accent/50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium">Feature</th>
              <th className="px-4 py-3 text-center text-sm font-medium">
                <div className="flex flex-col items-center gap-1">
                  <span className="text-opus">Gemini 2.5 Flash</span>
                  <span className="text-xs text-muted-foreground font-normal">Fast multimodal</span>
                </div>
              </th>
              <th className="px-4 py-3 text-center text-sm font-medium">
                <div className="flex flex-col items-center gap-1">
                  <span className="text-sonnet">Gemini 3 Flash</span>
                  <span className="text-xs text-muted-foreground font-normal">Latest flash</span>
                </div>
              </th>
              <th className="px-4 py-3 text-center text-sm font-medium">
                <div className="flex flex-col items-center gap-1">
                  <span className="text-haiku">Gemma 4 31B</span>
                  <span className="text-xs text-muted-foreground font-normal">Open model</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            <tr className="hover:bg-accent/30 transition-colors">
              <td className="px-4 py-3 text-sm">
                <div className="flex items-center gap-2">
                  <Brain className="size-4 text-primary" />
                  Intelligence
                </div>
              </td>
              <td className="px-4 py-3 text-center">
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-opus/10 text-opus text-xs font-medium">
                  High
                </span>
              </td>
              <td className="px-4 py-3 text-center">
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-sonnet/10 text-sonnet text-xs font-medium">
                  Higher
                </span>
              </td>
              <td className="px-4 py-3 text-center">
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-haiku/10 text-haiku text-xs font-medium">
                  Good
                </span>
              </td>
            </tr>

            <tr className="hover:bg-accent/30 transition-colors">
              <td className="px-4 py-3 text-sm">
                <div className="flex items-center gap-2">
                  <Zap className="size-4 text-primary" />
                  Speed
                </div>
              </td>
              <td className="px-4 py-3 text-center text-sm text-muted-foreground">Fast</td>
              <td className="px-4 py-3 text-center text-sm text-muted-foreground">Fastest</td>
              <td className="px-4 py-3 text-center text-sm text-muted-foreground">Fast</td>
            </tr>

            <tr className="hover:bg-accent/30 transition-colors">
              <td className="px-4 py-3 text-sm">
                <div className="flex items-center gap-2">
                  <DollarSign className="size-4 text-primary" />
                  Input Cost
                </div>
              </td>
              <td className="px-4 py-3 text-center text-sm">$0.35/1M</td>
              <td className="px-4 py-3 text-center text-sm">$0.40/1M</td>
              <td className="px-4 py-3 text-center text-sm">$0.20/1M</td>
            </tr>

            <tr className="hover:bg-accent/30 transition-colors">
              <td className="px-4 py-3 text-sm">
                <div className="flex items-center gap-2">
                  <DollarSign className="size-4 text-primary" />
                  Output Cost
                </div>
              </td>
              <td className="px-4 py-3 text-center text-sm">$1.05/1M</td>
              <td className="px-4 py-3 text-center text-sm">$1.20/1M</td>
              <td className="px-4 py-3 text-center text-sm">$0.60/1M</td>
            </tr>

            <tr className="hover:bg-accent/30 transition-colors">
              <td className="px-4 py-3 text-sm">Context Window</td>
              <td className="px-4 py-3 text-center text-sm">1M tokens</td>
              <td className="px-4 py-3 text-center text-sm">1M tokens</td>
              <td className="px-4 py-3 text-center text-sm">256K tokens</td>
            </tr>

            <tr className="hover:bg-accent/30 transition-colors">
              <td className="px-4 py-3 text-sm">Max Output</td>
              <td className="px-4 py-3 text-center text-sm">8K tokens</td>
              <td className="px-4 py-3 text-center text-sm">8K tokens</td>
              <td className="px-4 py-3 text-center text-sm">8K tokens</td>
            </tr>

            <tr className="hover:bg-accent/30 transition-colors">
              <td className="px-4 py-3 text-sm">Best For</td>
              <td className="px-4 py-3 text-center text-xs text-muted-foreground">Daily chat and extraction</td>
              <td className="px-4 py-3 text-center text-xs text-muted-foreground">Fastest production responses</td>
              <td className="px-4 py-3 text-center text-xs text-muted-foreground">Cost-optimized open model tasks</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 border-t border-border bg-accent/20">
        <p className="text-xs text-muted-foreground">
          💡 <span className="font-medium">Tip:</span> Start with Gemini 2.5 Flash, switch to Gemini 3 Flash for lower latency, and use Gemma 4 31B for cost-sensitive workloads.
        </p>
      </div>
    </div>
  );
}
