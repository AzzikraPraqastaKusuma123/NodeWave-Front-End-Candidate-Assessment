"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Link from 'next/link';

import { TLoginSchema, loginSchema } from "@/lib/validators";
import { useAuthStore } from "@/store/auth";
import { apiClient } from "@/lib/api";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const loginUser = async (data: TLoginSchema) => {
  const response = await apiClient.post("/auth/login", data);
  return response.data;
};

export function LoginForm() {
  const router = useRouter();
  const { setAuth } = useAuthStore();

  const form = useForm<TLoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const mutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      setAuth(data.token, data.user);
      toast.success("Login berhasil!");
      router.push("/todos");
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || "Login gagal. Coba lagi.";
      toast.error(message);
    },
  });

  const onSubmit = (data: TLoginSchema) => {
    mutation.mutate(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-white p-8 rounded-2xl shadow-md">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-600">Your Email / Username</FormLabel>
              <FormControl>
                <Input placeholder="soeraji@squareteam.com" {...field} className="mt-1 py-6" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-600">Enter Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="••••••••" {...field} className="mt-1 py-6" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Checkbox id="remember-me" />
            <label htmlFor="remember-me" className="text-sm font-medium text-gray-700">Remember Me</label>
          </div>
          <Link href="#" className="text-sm font-medium text-blue-600 hover:underline">
            Forgot Password
          </Link>
        </div>

        <Button type="submit" disabled={mutation.isPending} className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-6 rounded-lg">
          {mutation.isPending ? "Loading..." : "Login"}
        </Button>
        
        <p className="text-center text-sm text-gray-600 pt-4">
          Don't have an account?{' '}
          <Link href="../auth/register" className="font-semibold text-blue-600 hover:underline">
            Sign up
          </Link>
        </p>
      </form>
    </Form>
  );
}