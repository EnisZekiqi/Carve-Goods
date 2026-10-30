"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { useMutation, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { API } from "../api";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Eye, EyeClosed, Loader2,CheckCircle2,XCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "../hooks/useToast";
import Toast from "./Toast";
import { zodResolver } from '@hookform/resolvers/zod';

const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/, "Password must contain an uppercase letter")
  .regex(/[a-z]/, "Password must contain a lowercase letter")
  .regex(/[0-9]/, "Password must contain a number")
  .regex(/[^A-Za-z0-9]/, "Password must contain a special character");

const registerSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.email("Invalid email"),
  password: passwordSchema,
});

const logInSchema = z.object({
  email: z.email("Invalid email"),
  password: z.string().min(6, "Password is required"),
});

type RegisterInput = z.infer<typeof registerSchema>;
type LogInInput = z.infer<typeof logInSchema>;
type AuthView = "login" | "register";

function LegacyHomeContent() {
   const { showToast } = useToast();
  const route = useRouter();
  const [lookPw, setLookPw] = useState(false);
  const [chooseForm, setChooseForm] = useState<AuthView>("login");

  const loginForm = useForm<LogInInput>({
  resolver: zodResolver(logInSchema),
  mode: "onBlur",
});
 const registerForm = useForm<RegisterInput>({
  resolver: zodResolver(registerSchema),
  mode: "onBlur",
   criteriaMode: "all", //// all of the criterias on the registerSchema need to be filled 
});

  const mutationAdd = useMutation({
    mutationFn: async (newUser: RegisterInput) => API.pending_user.create(newUser),
    onSuccess: () => route.push("/verify_user"),
    onError: (error) => console.error("API Error:", error),
  });

  const mutationLogIn = useMutation({
    mutationFn: async (user: LogInInput) => API.pending_user.logIn(user),
    onSuccess: () => {
      // Force a fresh navigation so the newly-set auth cookie is included
      // and an unauthenticated prefetched /products route is not reused.
      window.location.replace("/products");
    },

onError: (error) => {
  console.error("LOGIN FAILED", error);
  showToast({
    kind: "error",
    message: "Unable to LogIn. Please try again.",
  });
},
  });
const types = registerForm.formState.errors.password?.types;
const passwordMessages = types
  ? Object.values(types).flatMap((message) =>
      Array.isArray(message) ? message : [message]
    )
  : [];
  const isLogin = chooseForm === "login";



const passwordValue = registerForm.watch('password') ?? '';

  const passwordChecks = [
    { label: '8+ characters', valid: passwordValue.length >= 8 },
    { label: 'Uppercase letter', valid: /[A-Z]/.test(passwordValue) },
    { label: 'Lowercase letter', valid: /[a-z]/.test(passwordValue) },
    { label: 'Number', valid: /\d/.test(passwordValue) },
    { label: 'Special symbol', valid: /[@$!%*?&]/.test(passwordValue) },
  ];


  return (
    <>
    <main className="relative flex min-h-[calc(90vh-5rem)] mask-x-from-80% mask-x-to-100%  flex-1 items-center justify-center overflow-hidden bg-foreground px-4 py-10 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-primary-light/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-primary-dark/20 blur-3xl" />

      <div className="relative z-10 w-full max-w-5xl">
        <div className="mb-4 grid grid-cols-2 rounded-xl border border-border/70 bg-background/70 p-1 lg:hidden">
          {(["login", "register"] as const).map((view) => (
            <button
              key={view}
              type="button"
              aria-pressed={chooseForm === view}
              onClick={() => setChooseForm(view)}
              className={`rounded-lg px-4 py-2.5 text-sm font-medium capitalize transition ${
                chooseForm === view
                  ? "bg-text text-background shadow-sm"
                  : "text-text-light hover:bg-foreground hover:text-text"
              }`}
            >
              {view}
            </button>
          ))}
        </div>

        <div className="relative grid overflow-hidden rounded-3xl border border-border/70 bg-background/80 shadow-2xl backdrop-blur-sm lg:min-h-[500px] lg:grid-cols-2">
          <form
            aria-hidden={!isLogin}
            onSubmit={loginForm.handleSubmit((data) => mutationLogIn.mutate(data))}
            className={`${isLogin ? "block" : "hidden"} w-full p-6 sm:p-10 lg:block lg:pt-16`}
          >
            <div className="mx-auto flex w-full max-w-md flex-col gap-8">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary-dark">Welcome back</p>
                <h1 className="text-4xl font-medium tracking-tight text-text sm:text-5xl">Login</h1>
                <p className="max-w-sm text-sm leading-6 text-text-light">Log in to continue to your account.</p>
              </div>

              <div className="space-y-2">
                <label htmlFor="login-email" className="text-sm font-medium text-text">Email address</label>
                <input
                  id="login-email"
                  {...loginForm.register("email")}
                  disabled={!isLogin}
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={loginForm.formState.errors.email ? "true" : "false"}
                  className="w-full z-[100] rounded-xl border border-border bg-foreground/70 px-4 py-3 text-sm text-text outline-none transition placeholder:text-text-lighter focus:border-primary-dark focus:ring-4 focus:ring-primary-dark/15 disabled:opacity-60"
                />
                {loginForm.formState.errors.email && <p className="text-xs text-red-500">{loginForm.formState.errors.email.message}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="login-password" className="text-sm font-medium text-text">Password</label>
                <div className="relative">
                  <input
                    id="login-password"
                    {...loginForm.register("password")}
                    disabled={!isLogin}
                    type={lookPw ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    aria-invalid={loginForm.formState.errors.password ? "true" : "false"}
                    className="w-full rounded-xl border border-border bg-foreground/70 px-4 py-3 pr-12 text-sm text-text outline-none transition placeholder:text-text-lighter focus:border-primary-dark focus:ring-4 focus:ring-primary-dark/15 disabled:opacity-60"
                  />
                  <button
                    type="button"
                    aria-label={lookPw ? "Hide password" : "Show password"}
                    onClick={() => setLookPw((previous) => !previous)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-text-light transition hover:bg-background hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-dark/50"
                  >
                    {lookPw ? <Eye size={18} /> : <EyeClosed size={18} />}
                  </button>
                </div>
                {loginForm.formState.errors.password && <p className="text-xs text-red-500">{loginForm.formState.errors.password.message}</p>}
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={!isLogin || mutationLogIn.isPending}
                  className="inline-flex min-w-32 cursor-pointer items-center justify-center gap-2 rounded-xl bg-text px-6 py-3 font-medium text-background transition hover:bg-text-light focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-dark/25 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {mutationLogIn.isPending ? <Loader2 className="animate-spin" size={18} /> : "Login"}
                </button>
                <p className="text-xs leading-5 text-text-lighter">
                  New here?{" "}
                  <button type="button" onClick={(e) => {
                    e.preventDefault()
                    setChooseForm("register")
                  }} className="font-medium cursor-pointer  text-primary-dark underline decoration-primary-dark/40 underline-offset-4 transition hover:text-primary">
                    Create an account
                  </button>
                </p>
              </div>
            </div>
          </form>

          <form
            aria-hidden={isLogin}
            onSubmit={registerForm.handleSubmit((data) => mutationAdd.mutate(data))}
            className={`${!isLogin ? "block" : "hidden"} w-full p-6 sm:p-10 lg:block lg:pt-16`}
          >
            <div className="mx-auto flex w-full max-w-md flex-col gap-8">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary-dark">Start here</p>
                <h2 className="text-4xl font-medium tracking-tight text-text sm:text-5xl">Create account</h2>
                <p className="max-w-sm text-sm leading-6 text-text-light">Join us and discover products chosen for everyday life.</p>
              </div>

              <div className="space-y-2">
                <label htmlFor="register-name" className="text-sm font-medium text-text">Name</label>
                <input
                  id="register-name"
                  {...registerForm.register("name")}
                  disabled={isLogin}
                  autoComplete="name"
                  placeholder="Your name"
                  className="w-full rounded-xl border border-border bg-foreground/70 px-4 py-3 text-sm text-text outline-none transition placeholder:text-text-lighter focus:border-primary-dark focus:ring-4 focus:ring-primary-dark/15 disabled:opacity-60"
                />
                {registerForm.formState.errors.name && <p className="text-xs text-red-500">{registerForm.formState.errors.name.message}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="register-email" className="text-sm font-medium text-text">Email address</label>
                <input
                  id="register-email"
                  {...registerForm.register("email")}
                  disabled={isLogin}
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-border bg-foreground/70 px-4 py-3 text-sm text-text outline-none transition placeholder:text-text-lighter focus:border-primary-dark focus:ring-4 focus:ring-primary-dark/15 disabled:opacity-60"
                />
                {registerForm.formState.errors.email && <p className="text-xs text-red-500">{registerForm.formState.errors.email.message}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="register-password" className="text-sm font-medium text-text">Password</label>
                <input
                  id="register-password"
                  {...registerForm.register("password")}
                  disabled={isLogin}
                  type="password"
                  autoComplete="new-password"
                  placeholder="At least 6 characters"
                  className="w-full rounded-xl border border-border bg-foreground/70 px-4 py-3 text-sm text-text outline-none transition placeholder:text-text-lighter focus:border-primary-dark focus:ring-4 focus:ring-primary-dark/15 disabled:opacity-60"
                />
               
                <div className="grid grid-cols-2 gap-1 rounded-lg border border-border bg-foreground px-3 py-2 text-xs  sm:grid-cols-2">
                {passwordChecks.map((rule) => (
                  <p key={rule.label} className={rule.valid ? 'text-green-300' : 'text-red-300'}>
                    <span className="mr-1 text-xs sm:text-sm inline-flex align-middle">
                      {rule.valid ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                    </span>
                    {rule.label}
                  </p>
                ))}
              </div>
              
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={isLogin || mutationAdd.isPending}
                  className="inline-flex min-w-40 items-center justify-center gap-2 rounded-xl bg-text px-6 py-3 font-medium text-background transition hover:bg-text-light focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-dark/25 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {mutationAdd.isPending ? <Loader2 className="animate-spin" size={18} /> : "Create account"}
                </button>
                <p className="text-xs leading-5 text-text-lighter">
                  Already registered?{" "}
                  <button type="button" onClick={() => setChooseForm("login")} className="font-medium text-primary-dark underline decoration-primary-dark/40 underline-offset-4 transition hover:text-primary">
                    Log in
                  </button>
                </p>
              </div>
            </div>
          </form>

          <motion.aside
            initial={false}
            animate={{ x: isLogin ? "100%" : "0%" }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className="absolute inset-y-0 left-0 z-20 hidden w-1/2 overflow-hidden rounded-3xl border border-border/60 bg-foreground shadow-2xl lg:block"
          >
            <div className="relative flex h-full flex-col justify-between overflow-hidden p-8 sm:p-10">
              <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-primary-light/40 blur-3xl" />
              <div className="absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-primary-dark/40 blur-3xl" />
              <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(var(--app-border)_1px,transparent_1px),linear-gradient(90deg,var(--app-border)_1px,transparent_1px)] [background-size:42px_42px]" />

              <div className="relative z-10 flex items-center gap-3">
                <svg width="32" height="auto" viewBox="0 0 50 39" fill="none" xmlns="http://www.w3.org/2000/svg" className="fill-text" aria-hidden="true">
                  <path d="M16.4992 2H37.5808L22.0816 24.9729H1L16.4992 2Z" />
                  <path d="M17.4224 27.102L11.4192 36H33.5008L49 13.0272H32.7024L23.2064 27.102Z" />
                </svg>
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-text">Carve Goods</span>
              </div>

              <div className="relative z-10 max-w-sm">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-primary-dark">
                  {isLogin ? "Welcome back" : "New here?"}
                </p>
                <h2 className="text-3xl font-medium tracking-tight text-text sm:text-4xl">
                  {isLogin ? "Good products. Considered simply." : "Your everyday, thoughtfully chosen."}
                </h2>
                <p className="mt-4 text-sm leading-6 text-text-light">
                  {isLogin ? "Create an account and discover useful products chosen for everyday life." : "Log in to continue exploring the Carve Goods collection."}
                </p>
               
              </div>

              <p className="relative z-10 text-xs uppercase tracking-[0.2em] text-text-lighter">Since 2024</p>
            </div>
          </motion.aside>
        </div>
      </div>
      
    </main>
    <Toast/>
    </>
  );
}

export default function LegacyHome() {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <LegacyHomeContent />
    </QueryClientProvider>
  );
}
