"use client";

import { useState } from "react";
import { useRouter } from "next/navigation"; 
import { useAuthStore } from "@/store/auth";

import { CreateTodoForm } from "@/components/todo/CreateTodoForm";
import { TodoList } from "@/components/todo/TodoList";
import { Button } from "@/components/ui/button";

type FilterStatus = "all" | "done" | "undone";

export default function TodosPage() {
  const [filter, setFilter] = useState<FilterStatus>("all");
  const router = useRouter();
  const { clearAuth } = useAuthStore(); 

  const handleLogout = () => {
    clearAuth(); 
    router.push('../auth/login'); 
  };

  return (
    <main className="container mx-auto py-10 max-w-2xl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-center">Pekerjaan Saya</h1>
        <Button variant="outline" onClick={handleLogout}>
          Logout
        </Button>
      </div>

      <div className="space-y-8">
        <CreateTodoForm />

        <div className="flex justify-center space-x-2">
          <Button variant={filter === 'all' ? 'default' : 'outline'} onClick={() => setFilter('all')}>
            Semua
          </Button>
          <Button variant={filter === 'done' ? 'default' : 'outline'} onClick={() => setFilter('done')}>
            Selesai
          </Button>
          <Button variant={filter === 'undone' ? 'default' : 'outline'} onClick={() => setFilter('undone')}>
            Belum Selesai
          </Button>
        </div>
        <TodoList filter={filter} />
      </div>
    </main>
  );
}