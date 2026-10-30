'use client'

import { API } from "@/app/api";
import { useTheme } from "@/app/hooks/useTheme";
import z from "@/node_modules/zod/v4/classic/external.cjs";
import { zodResolver } from "@hookform/resolvers/zod";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { Loader2, Moon, Sun } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

const SettingsPanel = () => {
const theme = useTheme((state) => state.theme);
const changeTheme = useTheme((state) => state.changeTheme);

 const updateEmail = z.object({
      currentPassword: z.string().min(6, "Password is required"),
      newEmail: z.email(),
    });
    type Email = z.infer<typeof updateEmail>;

const route = useRouter()

const {data,isLoading,error}=useQuery({
  queryKey:['admin'],
  queryFn:()=>API.admin.getAdmin(),
  staleTime: 5 * 60 * 1000, // 5 minutes
   gcTime: 30 * 60 * 1000,
})

 const EmailForm = useForm<Email>({
      resolver: zodResolver(updateEmail),
      mode: "onBlur",
    });

const settings = data?.admin ?? null

async function editEmail(data:Email) {
  try {
    await API.admin.editEmail(data.currentPassword, data.newEmail);
    route.push("/admin");
  } catch (error) {
    console.error("Login error:", error);
  }
}

  if (isLoading) {
        return 'Loading...'
    }

    if (error) {
        return 'Try Again , problem has accoured !'
    }


    return ( 
        <>
        <div className="mb-6">
        <h1 className="text-3xl font-semibold">Settings</h1>
        <p className="text-text-light">
          Manage your store and administration settings.
        </p>
      </div>
      <div className="flex justify-between w-full mt-6 border-t border-b border-border py-6">
        <div className="space-y-4">
          <span className="uppercase text-sm font-medium text-primary-dark">Current Theme</span>
          <p className="text-text-lighter text-xs font-light">Change the appearance to the User Interface</p>
        </div>
        <button className="flex items-center gap-2 bg-text text-foreground rounded-xl px-4 py-2 text-sm cursor-pointer hover:bg-text/70 transition-all duration-300" onClick={changeTheme}>{theme === 'light' ? <Moon size={18}/> : <Sun size={18}/>} {theme === 'light' ?'Dark Mode':'Light Mode'}</button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start w-full max-w-6xl mx-auto p-4 lg:p-6">
  
  
  <div className="flex flex-col items-start gap-6 lg:col-span-5 w-full bg-foreground/20 p-6 rounded-2xl border border-border/50">
    <div className="space-y-1">
      <span className="uppercase text-xs font-semibold tracking-wider text-primary-dark">Profile Overview</span>
      <h2 className="text-xl font-semibold text-text">Account Information</h2>
      <p className="text-text-lighter text-xs leading-relaxed text-balance">
        View your account details. Please keep your password and sensitive information secure.
      </p>
    </div>

    <div className="w-full space-y-4 divide-y divide-border/40">
      <div className="pt-4 first:pt-0 flex flex-col space-y-1">
        <span className="text-xs font-medium text-text-lighter">Email Address</span>
        <p className="text-text text-sm font-medium">{settings.email}</p>
      </div>

      <div className="pt-4 flex flex-col space-y-1">
        <span className="text-xs font-medium text-text-lighter">Full Name</span>
        <p className="text-text text-sm font-medium">{settings.name}</p>
      </div>

      <div className="pt-4 flex flex-col space-y-1">
        <span className="text-xs font-medium text-text-lighter">Role</span>
        <div className="inline-flex">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-dark/10 text-primary-dark uppercase">
            {settings.role}
          </span>
        </div>
      </div>
    </div>
  </div>

  
  <div className="flex flex-col gap-8 lg:col-span-7 w-full bg-foreground/20 p-6 rounded-2xl border border-border/50">
    
    {/* Change Email Form */}
    <form onSubmit={EmailForm.handleSubmit(editEmail)} className="space-y-4">
      <div className="space-y-1">
        <h3 className="text-sm font-semibold text-text">Update Email</h3>
        <p className="text-xs text-text-lighter">Enter your current password and a new email address.</p>
      </div>
      <div className="space-y-3">
        <input 
        {...EmailForm.register("currentPassword")}
          type="password" 
          placeholder="Current Password" 
          className="w-full rounded-xl border border-border bg-foreground/70 px-4 py-2.5 text-sm text-text outline-none transition placeholder:text-text-lighter focus:border-primary-dark focus:ring-4 focus:ring-primary-dark/15 disabled:opacity-60" 
        />
        <input 
        {...EmailForm.register("newEmail")}
          type="email" 
          placeholder="New email address (e.g., admin@example.com)" 
          className="w-full rounded-xl border border-border bg-foreground/70 px-4 py-2.5 text-sm text-text outline-none transition placeholder:text-text-lighter focus:border-primary-dark focus:ring-4 focus:ring-primary-dark/15 disabled:opacity-60" 
        />
      </div>
      <button 
      disabled={EmailForm.formState.isSubmitting}
        type="submit" 
        className="cursor-pointer bg-primary-dark text-white font-medium px-4 py-2.5 rounded-xl hover:bg-primary-dark/80 transition-all duration-200 text-sm w-full shadow-sm"
      >
        {EmailForm.formState.isSubmitting ? <Loader2 className="mx-auto animate-spin"/> : "Update Email"}
      </button>
    </form>

    <hr className="border-border/60" />

   
    <form className="space-y-4">
      <div className="space-y-1">
        <h3 className="text-sm font-semibold text-text">Change Password</h3>
        <p className="text-xs text-text-lighter">Ensure your account is using a long, secure password to stay safe.</p>
      </div>
      <div className="space-y-3">
        <input 
          type="password" 
          placeholder="Current Password" 
          className="w-full rounded-xl border border-border bg-foreground/70 px-4 py-2.5 text-sm text-text outline-none transition placeholder:text-text-lighter focus:border-primary-dark focus:ring-4 focus:ring-primary-dark/15 disabled:opacity-60" 
        />
        <input 
          type="password" 
          placeholder="New Password" 
          className="w-full rounded-xl border border-border bg-foreground/70 px-4 py-2.5 text-sm text-text outline-none transition placeholder:text-text-lighter focus:border-primary-dark focus:ring-4 focus:ring-primary-dark/15 disabled:opacity-60" 
        />
      </div>
      <button 
        type="submit" 
        className="cursor-pointer bg-primary-dark text-white font-medium px-4 py-2.5 rounded-xl hover:bg-primary-dark/80 transition-all duration-200 text-sm w-full shadow-sm"
      >
        Update Password
      </button>
    </form>

  </div>
</div>
        </>
     );
}
 
export default function Page (){
  const [queryClient] = useState(() => new QueryClient());

  return(
    <QueryClientProvider client={queryClient}>
      <SettingsPanel />
    </QueryClientProvider>
  )
}