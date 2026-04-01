import { KanbanBoard } from "@/components/board/kanban-board";
import { BoardHeader } from "@/components/board/board-header";

export default function BoardPage() {
  return (
    <div className="flex flex-col h-screen">
      <BoardHeader />
      <main className="flex-1 overflow-x-auto">
        <KanbanBoard />
      </main>
    </div>
  );
}
