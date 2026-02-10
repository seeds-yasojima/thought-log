import { Search, Plus, PanelLeftClose, PanelLeft, X, Settings } from "lucide-react";
import { ja } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Calendar } from "@/components/ui/calendar";
import { NoteListItem } from "@/components/note-list-item";
import type { Note } from "@/hooks/use-notes";
import { cn } from "@/lib/utils";

interface SidebarProps {
  notes: Note[];
  selectedId: string | null;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onCreateNote: () => void;
  onSelectNote: (id: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  filterDate: Date | undefined;
  onFilterDateChange: (date: Date | undefined) => void;
  hasNotesOnDate: (date: Date) => boolean;
  onOpenSettings?: () => void;
}

export function Sidebar({
  notes,
  selectedId,
  searchQuery,
  onSearchChange,
  onCreateNote,
  onSelectNote,
  isCollapsed,
  onToggleCollapse,
  filterDate,
  onFilterDateChange,
  hasNotesOnDate,
  onOpenSettings,
}: SidebarProps) {
  const handleDateSelect = (date: Date | undefined) => {
    // Always keep a date selected — navigate to the chosen date
    if (date) {
      onFilterDateChange(date);
    }
  };

  const isToday = filterDate
    ? filterDate.toDateString() === new Date().toDateString()
    : false;

  const filterLabel = filterDate
    ? isToday
      ? "今日"
      : filterDate.toLocaleDateString("ja-JP", {
          month: "long",
          day: "numeric",
        })
    : null;

  return (
    <aside
      className={cn(
        "h-screen border-r border-border bg-muted/30 flex flex-col transition-all duration-300 ease-in-out shrink-0",
        isCollapsed ? "w-0 overflow-hidden md:w-14" : "w-72"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 pt-3 pb-2">
        {!isCollapsed && (
          <h1 className="text-base font-semibold tracking-tight text-foreground">
            Thought Log
          </h1>
        )}
        <div className="flex items-center gap-1">
          {!isCollapsed && (
            <>
              {onOpenSettings && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-foreground"
                      onClick={onOpenSettings}
                    >
                      <Settings className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">
                    <p>背景色やフォントを変更</p>
                  </TooltipContent>
                </Tooltip>
              )}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={onCreateNote}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  <p>思考を書き留める (⌘N)</p>
                </TooltipContent>
              </Tooltip>
            </>
          )}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 hidden md:flex"
                onClick={onToggleCollapse}
              >
                {isCollapsed ? (
                  <PanelLeft className="h-4 w-4" />
                ) : (
                  <PanelLeftClose className="h-4 w-4" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p>{isCollapsed ? "サイドバーを開く" : "サイドバーを閉じる"}</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>

      {!isCollapsed && (
        <>
          {/* Search */}
          <div className="px-3 pb-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                placeholder="思考を検索..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="h-8 pl-8 text-sm bg-background/60"
              />
            </div>
          </div>

          <Separator />

          {/* Date filter badge */}
          {filterLabel && (
            <div className="px-3 pt-2 pb-1">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span>{filterLabel}の思考</span>
                {!isToday && (
                  <button
                    onClick={() => onFilterDateChange(new Date())}
                    className="hover:text-foreground transition-colors"
                    title="今日に戻る"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Note List */}
          <ScrollArea className="flex-1 min-h-0">
            <div className="p-2 space-y-0.5">
              {notes.length === 0 ? (
                <div className="px-3 py-6 text-center">
                  <p className="text-sm text-muted-foreground">
                    {searchQuery
                      ? "見つかりませんでした"
                      : isToday
                        ? "今日はまだ何も書かれていません"
                        : "この日の記録はありません"}
                  </p>
                  {!searchQuery && (
                    <Button
                      variant="link"
                      size="sm"
                      className="mt-1 text-xs"
                      onClick={onCreateNote}
                    >
                      {isToday ? "今の考えを書き留める" : "この日の思考を追加する"}
                    </Button>
                  )}
                </div>
              ) : (
                notes.map((note) => (
                  <NoteListItem
                    key={note.id}
                    note={note}
                    isSelected={selectedId === note.id}
                    onSelect={onSelectNote}
                  />
                ))
              )}
            </div>
          </ScrollArea>

          <Separator />

          {/* Calendar */}
          <div className="p-2 shrink-0">
            <Calendar
              mode="single"
              selected={filterDate}
              onSelect={handleDateSelect}
              disabled={{ after: new Date() }}
              modifiers={{ hasNotes: hasNotesOnDate }}
              modifiersClassNames={{
                hasNotes: "has-notes-dot",
              }}
              locale={ja}
              weekStartsOn={1}
              className="w-full [--cell-size:--spacing(8)]"
            />
          </div>

        </>
      )}
    </aside>
  );
}
