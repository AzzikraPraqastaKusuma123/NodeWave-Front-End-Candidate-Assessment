"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

type Todo = {
  id: string;
  title: string;
  description: string;
  is_done: boolean;
};
type FilterStatus = "all" | "done" | "undone";


async function fetchTodos(filter: FilterStatus): Promise<Todo[]> {
  const params = new URLSearchParams();
  if (filter === 'done') {
    params.append('status', 'true');
  } else if (filter === 'undone') {
    params.append('status', 'false');
  }

  const { data } = await apiClient.get(`/todos?${params.toString()}`);
  return data.data.todos;
}

async function deleteTodo(todoId: string) {
  return apiClient.delete(`/todos/${todoId}`);
}
async function updateTodoStatus({ todoId, is_done }: { todoId: string; is_done: boolean }) {
  return apiClient.patch(`/todos/${todoId}`, { is_done });
}

export function TodoList({ filter }: { filter: FilterStatus }) {
  const queryClient = useQueryClient();

  const { data: todos, isLoading, error } = useQuery<Todo[]>({
    queryKey: ['todos', filter],
    queryFn: () => fetchTodos(filter),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      toast.success("Todo berhasil dihapus!");
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    }, 
  });
  const updateStatusMutation = useMutation({
    mutationFn: updateTodoStatus,
    onSuccess: () => {
      toast.success("Status todo berhasil diubah!");
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    }, 
  });

  const handleDelete = (id: string) => deleteMutation.mutate(id);
  const handleToggleStatus = (id: string, currentStatus: boolean) => {
    updateStatusMutation.mutate({ todoId: id, is_done: !currentStatus });
  };


  if (isLoading) return <div>Memuat daftar todo...</div>;
  if (error) return <div>Terjadi kesalahan: {error.message}</div>;

  return (
    <div className="mt-8">
  
      {todos && todos.length > 0 ? (
        <ul className="space-y-4">
          {todos.map((todo) => (
            <li key={todo.id} className="flex items-center justify-between p-4 border rounded-lg shadow-sm">
              <div>
                <h3 className={`font-semibold ${todo.is_done ? 'line-through text-gray-500' : ''}`}>{todo.title}</h3>
                <p className={`text-sm text-gray-600 ${todo.is_done ? 'line-through' : ''}`}>{todo.description}</p>
              </div>
              <div className="space-x-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handleToggleStatus(todo.id, todo.is_done)}
                  disabled={updateStatusMutation.isPending}
                >
                  {todo.is_done ? 'Batal' : 'Selesai'}
                </Button>
                <Button 
                  variant="destructive" 
                  size="sm" 
                  onClick={() => handleDelete(todo.id)}
                  disabled={deleteMutation.isPending}
                >
                  Hapus
                </Button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-gray-500 mt-8">Tidak ada pekerjaan yang cocok dengan filter ini.</p>
      )}
    </div>
  );
}