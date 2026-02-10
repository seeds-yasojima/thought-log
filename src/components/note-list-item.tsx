import type { Note } from "@/hooks/use-notes";
import { cn } from "@/lib/utils";

function stripHtml(html: string): string {
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || "";
}

function formatDate(timestamp: number): string {
  const now = new Date();
  const date = new Date(timestamp);
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return date.toLocaleTimeString("ja-JP", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  if (diffDays === 1) {
    return "昨日";
  }
  if (diffDays < 7) {
    return `${diffDays}日前`;
  }
  return date.toLocaleDateString("ja-JP", {
    month: "short",
    day: "numeric",
  });
}

interface NoteListItemProps {
  note: Note;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export function NoteListItem({ note, isSelected, onSelect }: NoteListItemProps) {
  const title = note.title || "無題の思考";
  const preview = stripHtml(note.content).slice(0, 80) || "まだ何も書かれていません";

  return (
    <button
      onClick={() => onSelect(note.id)}
      className={cn(
        "w-full text-left px-3 py-2.5 rounded-lg transition-colors duration-150 group overflow-hidden",
        isSelected
          ? "bg-foreground/10 text-foreground hover:bg-foreground/12"
          : "text-foreground hover:bg-foreground/5"
      )}
    >
      <div className="font-medium text-sm truncate leading-snug">
        {title}
      </div>
      <div className="flex items-center gap-2 mt-0.5 min-w-0">
        <span className="text-xs text-muted-foreground shrink-0">
          {formatDate(note.updatedAt)}
        </span>
        <span className="text-xs text-muted-foreground truncate min-w-0">
          {preview}
        </span>
      </div>
    </button>
  );
}
