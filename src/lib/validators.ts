import { z } from "zod";

// Skema untuk form Login
export const loginSchema = z.object({
  email: z.string().email({ message: "Format email tidak valid." }),
  password: z.string().min(6, { message: "Password minimal 6 karakter." }),
});

// Skema untuk form Tambah/Edit Todo
export const todoSchema = z.object({
  title: z.string().min(3, { message: "Judul minimal 3 karakter." }),
  description: z.string().optional(),
});

// Skema untuk form Registrasi (diperbarui)
export const registerSchema = z.object({
  firstName: z.string().min(2, { message: "Nama depan minimal 2 karakter." }),
  lastName: z.string().min(2, { message: "Nama belakang minimal 2 karakter." }),
  phone: z.string().min(10, { message: "Nomor telepon tidak valid."}),
  country: z.string().min(2, { message: "Negara harus diisi."}),
  email: z.string().email({ message: "Format email tidak valid." }),
  password: z.string().min(6, { message: "Password minimal 6 karakter." }),
  confirmPassword: z.string(),
  about: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Password tidak cocok",
  path: ["confirmPassword"], // Menampilkan error di kolom confirm password
});

// Mengekstrak tipe data TypeScript dari semua skema
export type TLoginSchema = z.infer<typeof loginSchema>;
export type TTodoSchema = z.infer<typeof todoSchema>;
export type TRegisterSchema = z.infer<typeof registerSchema>;