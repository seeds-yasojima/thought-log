import { Lightbulb, PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  onCreateNote: () => void;
}

export function EmptyState({ onCreateNote }: EmptyStateProps) {
  return (
    <div className="flex-1 flex items-center justify-center h-screen">
      <div className="text-center max-w-sm mx-auto px-4">
        <div className="mx-auto w-16 h-16 rounded-2xl bg-muted/80 flex items-center justify-center mb-6">
          <Lightbulb className="h-8 w-8 text-muted-foreground" />
        </div>
        <h2 className="text-lg font-semibold text-foreground mb-2">
          今、何を考えていますか？
        </h2>
        <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
          ふと浮かんだアイデアや気づき、学んだことを
          <br />
          書き留めておきましょう。
        </p>
        <Button onClick={onCreateNote} className="gap-2">
          <PenLine className="h-4 w-4" />
          思考を書き留める
        </Button>
        <p className="text-xs text-muted-foreground mt-4">
          ⌘N でもすぐに書き始められます
        </p>
      </div>
    </div>
  );
}
