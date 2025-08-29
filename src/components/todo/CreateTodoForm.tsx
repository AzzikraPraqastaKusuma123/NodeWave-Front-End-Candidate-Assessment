"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { TTodoSchema, todoSchema } from "@/lib/validators";
import { apiClient } from "@/lib/api";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";

export function CreateTodoForm() {
  const queryClient = useQueryClient();

  const form = useForm<TTodoSchema>({
    resolver: zodResolver(todoSchema),
    defaultValues: { title: "", description: "" },
  });

  const mutation = useMutation({
    mutationFn: (newTodo: TTodoSchema) => apiClient.post('/todos', newTodo),
    onSuccess: () => {
      toast.success("Todo baru berhasil ditambahkan!");
      queryClient.invalidateQueries({ queryKey: ['todos'] });
      form.reset(); 
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Gagal menambahkan todo.");
    },
  });

  const onSubmit = (data: TTodoSchema) => {
    mutation.mutate(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 border p-6 rounded-lg shadow-sm">
        <h2 className="text-xl font-semibold">Tambah Pekerjaan Baru</h2>
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <Input placeholder="Judul pekerjaan..." {...field} />
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <Input placeholder="Deskripsi singkat (opsional)..." {...field} />
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={mutation.isPending} className="w-full">
          {mutation.isPending ? "Menyimpan..." : "Tambah Todo"}
        </Button>
      </form>
    </Form>
  );
}