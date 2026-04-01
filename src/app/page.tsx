import { BoardHeader } from "@/components/board/board-header";
import { KanbanBoard } from "@/components/board/kanban-board";
import { ShopPage } from "@/components/shop/shop-page";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Home() {
  return (
    <div className="flex flex-col h-screen">
      <BoardHeader />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <Tabs defaultValue="tasks" className="w-full">
            <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
                <TabsTrigger value="tasks">Task</TabsTrigger>
                <TabsTrigger value="shop">Shop</TabsTrigger>
            </TabsList>
            <TabsContent value="tasks" className="mt-6">
                <KanbanBoard />
            </TabsContent>
            <TabsContent value="shop" className="mt-6">
                <ShopPage />
            </TabsContent>
            </Tabs>
        </div>
      </main>
    </div>
  );
}
