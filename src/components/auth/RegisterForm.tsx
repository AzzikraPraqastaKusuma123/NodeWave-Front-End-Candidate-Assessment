"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Link from "next/link";

import { TRegisterSchema, registerSchema } from "@/lib/validators";
import { apiClient } from "@/lib/api";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";


const registerUser = async (data: TRegisterSchema) => {
  const apiData = {
    name: `${data.firstName} ${data.lastName}`,
    email: data.email,
    password: data.password,
  };
  const response = await apiClient.post("/auth/register", apiData);
  return response.data;
};

export function RegisterForm() {
  const router = useRouter();

  const form = useForm<TRegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      country: "",
      email: "",
      password: "",
      confirmPassword: "",
      about: "",
    },
  });

  const mutation = useMutation({
    mutationFn: registerUser,
    onSuccess: () => {
      toast.success("Registrasi berhasil! Silakan login.");
      router.push("/login");
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || "Registrasi gagal. Coba lagi.";
      toast.error(message);
    },
  });

  const onSubmit = (data: TRegisterSchema) => {
    mutation.mutate(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 bg-white p-8 rounded-2xl shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField control={form.control} name="firstName" render={({ field }) => ( <FormItem><FormLabel>First Name</FormLabel><FormControl><Input placeholder="Soeraji" {...field} className="py-6" /></FormControl><FormMessage /></FormItem> )} />
          <FormField control={form.control} name="lastName" render={({ field }) => ( <FormItem><FormLabel>Last Name</FormLabel><FormControl><Input placeholder="Adiningrat" {...field} className="py-6"/></FormControl><FormMessage /></FormItem> )} />
          <FormField control={form.control} name="phone" render={({ field }) => ( <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input placeholder="812..." {...field} className="py-6"/></FormControl><FormMessage /></FormItem> )} />
          <FormField control={form.control} name="country" render={({ field }) => (
            <FormItem><FormLabel>Your Country</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl><SelectTrigger className="py-6"><SelectValue placeholder="Select a country" /></SelectTrigger></FormControl>
                <SelectContent><SelectItem value="indonesia">Indonesia</SelectItem><SelectItem value="malaysia">Malaysia</SelectItem><SelectItem value="singapore">Singapore</SelectItem></SelectContent>
              </Select><FormMessage />
            </FormItem>
          )} />
        </div>
        <FormField control={form.control} name="email" render={({ field }) => ( <FormItem><FormLabel>Mail Address</FormLabel><FormControl><Input placeholder="soeraji@squareteam.com" {...field} className="py-6"/></FormControl><FormMessage /></FormItem> )} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField control={form.control} name="password" render={({ field }) => ( <FormItem><FormLabel>Password</FormLabel><FormControl><Input type="password" placeholder="••••••••" {...field} className="py-6"/></FormControl><FormMessage /></FormItem> )} />
          <FormField control={form.control} name="confirmPassword" render={({ field }) => ( <FormItem><FormLabel>Confirm Password</FormLabel><FormControl><Input type="password" placeholder="••••••••" {...field} className="py-6"/></FormControl><FormMessage /></FormItem> )} />
        </div>
        <FormField control={form.control} name="about" render={({ field }) => ( <FormItem><FormLabel>Tell us about yourself</FormLabel><FormControl><Textarea placeholder="Hello my name..." {...field} /></FormControl><FormMessage /></FormItem> )} />
        
        <div className="flex items-center justify-end space-x-4 pt-4">
            <Button type="button" variant="ghost" className="px-6 py-5">
                <Link href="/login">Login</Link>
            </Button>
            <Button type="submit" disabled={mutation.isPending} className="bg-blue-600 hover:bg-blue-700 px-6 py-5">
                {mutation.isPending ? "Processing..." : "Register"}
            </Button>
        </div>
      </form>
    </Form>
  );
}