'use client'
import { API } from "../api";
import z from "zod";
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { AdminLoginInput } from "../api/adminApi";
import Toast from "../components/Toast";
import { useToast } from "../hooks/useToast";
import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";

const Admin = () => {

    const logInSchema = z.object({
      email: z.email("Invalid email"),
      password: z.string().min(6, "Password is required"),
    });
    type LogInInput = z.infer<typeof logInSchema>;
    
    const route = useRouter();
    const { showToast } = useToast();
    const loginForm = useForm<LogInInput>({
      resolver: zodResolver(logInSchema),
      mode: "onBlur",
    });

     async function adminLogin(data: LogInInput) {
          try {
    await API.admin.loginAdmin(data.email, data.password);

    showToast({
      kind: "create",
      message: "LogIn was Successful",
    });

    route.push("/admin/verify");
  } catch (error) {
    console.error("Login error:", error);

    showToast({
      kind: "error",
      message: "There was a problem, try again!",
    });
  }
    }
    return ( 
        <section className="container-design relative flex-1 pt-10">
            <section className="relative z-10 mx-auto mb-4 grid min-h-[600px] max-w-6xl border border-border rounded-lg items-center gap-8 bg-background p-4 sm:p-6 md:grid-cols-2 md:gap-12 lg:!p-0">
            <div className="relative flex min-h-[380px] flex-col items-center justify-center overflow-hidden rounded-2xl border-r border-border bg-foreground p-8 text-center sm:min-h-[480px] md:min-h-full">
                <div className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-primary/40 opacity-70 blur-3xl" />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--app-border)_1px,transparent_1px),linear-gradient(90deg,var(--app-border)_1px,transparent_1px)] bg-size-[42px_42px] opacity-30" />
                <div className="pointer-events-none absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-primary/40 opacity-70 blur-3xl" />
                <div className="relative z-10 flex flex-col items-center">
                    <img src="/3dLogo.png" className="mb-6 h-40 w-40 object-contain sm:h-48 sm:w-48" alt="Carve Goods logo" />
                    <h1 className="text-3xl font-semibold uppercase tracking-[0.18em] text-text sm:text-4xl">Carve Goods</h1>
                    <p className="mt-3 max-w-xs text-sm leading-6 text-text-light">A beautiful space to manage the products your customers love.</p>
                    <span className="mt-8 rounded-full border border-border bg-background/60 px-4 py-2 text-xs font-medium text-text-lighter">ADMIN PORTAL</span>
                </div>
            </div>
            <form onSubmit={loginForm.handleSubmit(adminLogin)} 
            className="admin mx-auto flex w-full max-w-md flex-col gap-6 py-6 md:py-12">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-dark">Welcome back, admin</p>
                    <h2 className="mt-3 text-3xl font-medium tracking-tight text-text sm:text-4xl">Sign in to continue</h2>
                    <p className="mt-2 text-sm leading-6 text-text-light">Enter your account details to access the dashboard.</p>
                </div>
                <div className="space-y-2">
                    <label htmlFor="admin-email" className="text-sm font-medium text-text">Email</label>
                   <input
                  id="login-email"
                  {...loginForm.register("email")}
                  
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={loginForm.formState.errors.email ? "true" : "false"}
                  className="w-full z-[100] rounded-xl border border-border bg-foreground/70 px-4 py-3 text-sm text-text outline-none transition placeholder:text-text-lighter focus:border-primary-dark focus:ring-4 focus:ring-primary-dark/15 disabled:opacity-60"
                />
                </div>
                <div className="space-y-2">
                    <label htmlFor="admin-password" className="text-sm font-medium text-text">Password</label>
                    <input
                    id="login-password"
                    {...loginForm.register("password")}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    aria-invalid={loginForm.formState.errors.password ? "true" : "false"}
                    className="w-full rounded-xl border border-border bg-foreground/70 px-4 py-3 pr-12 text-sm text-text outline-none transition placeholder:text-text-lighter focus:border-primary-dark focus:ring-4 focus:ring-primary-dark/15 disabled:opacity-60"
                  />
                </div>
                <button 
                 disabled={loginForm.formState.isSubmitting}
                type="submit" className="mt-1 cursor-pointer w-full rounded-xl bg-primary-dark px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-dark/25">{loginForm.formState.isSubmitting ? <Loader2 className="mx-auto animate-spin"/> : "Sign in"}</button>
                <p className="text-center text-xs text-text-lighter">Restricted to authorized administrators.</p>
            </form>
            
        </section>
        <div aria-hidden="true" className="pointer-events-none absolute z-0 bg-primary-dark opacity-40 blur-2xl w-40 h-40 top-0 right-0"></div>
            <div aria-hidden="true" className="pointer-events-none absolute z-0 bg-background opacity-60 blur-2xl w-40 h-40 bottom-0 left-0"></div>
        </section>
     );
}
 
export default Admin;