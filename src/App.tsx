import { useState, useEffect, useCallback } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { PanelLeft } from "lucide-react";
import { useNotes } from "@/hooks/use-notes";
import { useSettings, contentWidthOptions } from "@/hooks/use-settings";
import { Sidebar } from "@/components/sidebar";
import { EditorPanel } from "@/components/editor-panel";
import { EmptyState } from "@/components/empty-state";
import { SettingsModal } from "@/components/settings-modal";

function App() {
  const {
    notes,
    selectedNote,
    selectedId,
    searchQuery,
    setSearchQuery,
    filterDate,
    setFilterDate,
    hasNotesOnDate,
    createNote,
    updateNote,
    deleteNote,
    selectNote,
  } = useNotes();

  const { settings, updateSetting, resetSettings } = useSettings();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [noteToDelete, setNoteToDelete] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Handle delete confirmation
  const handleDeleteRequest = useCallback(() => {
    if (selectedId) {
      setNoteToDelete(selectedId);
      setDeleteDialogOpen(true);
    }
  }, [selectedId]);

  const handleDeleteConfirm = useCallback(() => {
    if (noteToDelete) {
      deleteNote(noteToDelete);
      setNoteToDelete(null);
    }
    setDeleteDialogOpen(false);
  }, [noteToDelete, deleteNote]);

  // Handle note selection on mobile
  const handleSelectNote = useCallback(
    (id: string) => {
      selectNote(id);
      setMobileMenuOpen(false);
    },
    [selectNote]
  );

  // Handle note creation
  const handleCreateNote = useCallback(() => {
    createNote();
    setMobileMenuOpen(false);
  }, [createNote]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + N = New note
      if ((e.metaKey || e.ctrlKey) && e.key === "n") {
        e.preventDefault();
        handleCreateNote();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleCreateNote]);

  return (
    <TooltipProvider delayDuration={300}>
      <div className="flex h-screen w-screen overflow-hidden bg-background">
        {/* Mobile overlay */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black/20 z-40 md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Mobile sidebar */}
        <div
          className={`fixed inset-y-0 left-0 z-50 md:hidden transition-transform duration-300 ease-in-out ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <Sidebar
            notes={notes}
            selectedId={selectedId}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onCreateNote={handleCreateNote}
            onSelectNote={handleSelectNote}
            isCollapsed={false}
            onToggleCollapse={() => setMobileMenuOpen(false)}
            filterDate={filterDate}
            onFilterDateChange={setFilterDate}
            hasNotesOnDate={hasNotesOnDate}
            onOpenSettings={() => setSettingsOpen(true)}
          />
        </div>

        {/* Desktop sidebar */}
        <div className="hidden md:block">
          <Sidebar
            notes={notes}
            selectedId={selectedId}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onCreateNote={handleCreateNote}
            onSelectNote={handleSelectNote}
            isCollapsed={sidebarCollapsed}
            onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
            filterDate={filterDate}
            onFilterDateChange={setFilterDate}
            hasNotesOnDate={hasNotesOnDate}
            onOpenSettings={() => setSettingsOpen(true)}
          />
        </div>

        {/* Main content */}
        <main className="flex-1 flex flex-col min-w-0">
          {/* Mobile header */}
          <div className="flex items-center h-12 px-3 border-b border-border md:hidden">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setMobileMenuOpen(true)}
            >
              <PanelLeft className="h-4 w-4" />
            </Button>
            <span className="ml-2 text-sm font-medium truncate">
              {selectedNote ? selectedNote.title || "無題の思考" : "Thought Log"}
            </span>
          </div>

          {selectedNote ? (
            <EditorPanel
              key={selectedNote.id}
              note={selectedNote}
              onUpdateTitle={(title) =>
                updateNote(selectedNote.id, { title })
              }
              onUpdateContent={(content) =>
                updateNote(selectedNote.id, { content })
              }
              onDelete={handleDeleteRequest}
              contentWidthClass={
                contentWidthOptions.find((o) => o.id === settings.contentWidth)
                  ?.className
              }
            />
          ) : (
            <EmptyState onCreateNote={handleCreateNote} />
          )}
        </main>
      </div>

      {/* Delete confirmation dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>この思考を削除しますか？</AlertDialogTitle>
            <AlertDialogDescription>
              この操作は元に戻せません。記録は完全に削除されます。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>キャンセル</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-destructive text-white hover:bg-destructive/90"
            >
              削除
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Settings modal */}
      <SettingsModal
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        settings={settings}
        onUpdateSetting={updateSetting}
        onReset={resetSettings}
      />
    </TooltipProvider>
  );
}

export default App;
