import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { EditorContent } from "@tiptap/react";
import { useEffect, useRef, useCallback } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { TiptapToolbar } from "@/components/tiptap-toolbar";
import type { Note } from "@/hooks/use-notes";
import { cn } from "@/lib/utils";

interface EditorPanelProps {
  note: Note;
  onUpdateTitle: (title: string) => void;
  onUpdateContent: (content: string) => void;
  onDelete: () => void;
  contentWidthClass?: string;
}

export function EditorPanel({
  note,
  onUpdateTitle,
  onUpdateContent,
  onDelete,
  contentWidthClass,
}: EditorPanelProps) {
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(null);

  const handleContentUpdate = useCallback(
    (html: string) => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
      debounceRef.current = setTimeout(() => {
        onUpdateContent(html);
      }, 300);
    },
    [onUpdateContent]
  );

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: "今、何を考えていますか？",
      }),
    ],
    content: note.content,
    onUpdate: ({ editor }) => {
      handleContentUpdate(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: "focus:outline-none min-h-[calc(100vh-200px)] py-2",
      },
    },
  });

  // Sync content when note changes
  useEffect(() => {
    if (editor && editor.getHTML() !== note.content) {
      editor.commands.setContent(note.content, { emitUpdate: false });
    }
  }, [editor, note.id, note.content]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  const formattedDate = new Date(note.updatedAt).toLocaleString("ja-JP", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden">
      {/* Top bar with toolbar and actions */}
      <div className="flex items-center justify-between border-b border-border px-2 min-h-[42px]">
        <div className="overflow-x-auto scrollbar-none">
          <TiptapToolbar editor={editor} />
        </div>
        <div className="flex items-center gap-1.5 shrink-0 ml-2">
          <span className="text-xs text-muted-foreground hidden lg:inline whitespace-nowrap">
            {formattedDate}
          </span>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                onClick={onDelete}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              <p>この思考を削除</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>

      {/* Title + Editor */}
      <div className="flex-1 overflow-y-auto">
        <div className={cn("pt-10 pb-6", contentWidthClass || "max-w-3xl mx-auto px-8")}>
          <input
            type="text"
            value={note.title}
            onChange={(e) => onUpdateTitle(e.target.value)}
            placeholder="タイトルをつける..."
            className="w-full text-2xl md:text-3xl font-bold bg-transparent border-none outline-none placeholder:text-muted-foreground/60 mb-4"
          />
          <Separator className="mb-4" />
          <EditorContent editor={editor} />
        </div>
      </div>
    </div>
  );
}
