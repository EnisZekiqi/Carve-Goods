"use client";

import { useForm } from 'react-hook-form';
import { z } from "zod";
import { useMutation, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { API } from "../api";
import { useRouter } from "next/navigation";

const registerSchema = z.object({
email: z.string().email("Invalid email"),  
  code: z.string().min(6, "Please check the code again"),
});

type RegisterInput = z.infer<typeof registerSchema>;

function VerifyUser() {
  const route = useRouter();
  
  // Pass the resolver to hook-form so it knows how to handle errors
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterInput>();

  const mutationAdd = useMutation({
    mutationFn: async (newUser: RegisterInput) => {
      // Pass just the registration data to the API
      return API.pending_user.register(newUser);
    },
    onSuccess: () => {
      route.push('/blogs');
    },
    onError: (error) => {
      console.error("API Error:", error);
    }
  });

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <form 
        className="flex flex-col items-start gap-4 p-4 border border-amber-100" 
        onSubmit={handleSubmit((data) => mutationAdd.mutate(data))}
      >
        <h1>Verify User</h1>
        <input {...register("email")} type="text" placeholder="Email" />
        <input {...register("code")} type="text" placeholder="Password" />
        {errors.code && <span className="text-red-500 text-xs">{errors.code.message}</span>}
        
        <button type="submit" disabled={mutationAdd.isPending}>
          {mutationAdd.isPending ? "Creating..." : "Create User"}
        </button>
      </form>
    </div>
  );
}

export default function Page () {
  const queryClient = new QueryClient();
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <QueryClientProvider client={queryClient}>
        <VerifyUser />
      </QueryClientProvider>
    </div>
  );
}