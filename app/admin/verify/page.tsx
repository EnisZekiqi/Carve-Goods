'use client'
import { API } from "@/app/api";
import z from "zod";
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";
import Toast from "@/app/components/Toast";
import { useToast } from "@/app/hooks/useToast";
const VerifyAdmin = () => {
    const route = useRouter()
const { showToast } = useToast();

    const schema = z.object({
    email:z.email("Invalid email"),
  code: z.string().regex(/^\d{6}$/, "Code must contain 6 digits"),
});
type FormData = z.infer<typeof schema>;

const {
  register,
  setValue,
  watch,
  handleSubmit,
  formState: { errors, isSubmitting },
} = useForm<FormData>({
  resolver: zodResolver(schema),
  defaultValues: { code: "" },
});
    const code = watch("code");

    const onSubmit = async (data: FormData) => {
     try {
    const response = await API.admin.verifyAdmin(data.email, data.code);
      console.log(response)
     showToast({
      kind:'create',
      message:'Verify went successfully '
    })
   setTimeout(() => {
     route.push("/admin/dashboard");
   }, 3000);
  } catch (error) {
    console.error("Verification failed:", error);
      showToast({
    kind: "error",
    message: error instanceof Error
      ? error.message
      : "Something went wrong.",
  });
  }
  };

    return (
      <>
      <div className="flex-1"></div> 
        <section className="container-design relative flex-1 pt-10 ">
          
        <section className="max-w-5xl bg-background p-10 rounded-lg mx-auto flex flex-col items-center gap-4">
            <h1 className="text-4xl font-medium text-text tracking-tighter">Verify the Account before moving on !</h1>
            <p className="text-md font-base text-text-light ">This process follows with the emails enlisted in the login for the admin access !</p>
            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
           <input
                  id="login-email"
                  {...register("email")}
                  
                  type="email"
                  autoComplete="email"
                  placeholder="Verify the email again!"
                  className="w-full z-[100] rounded-xl border border-border bg-foreground/70 px-4 py-3 text-sm text-text outline-none transition placeholder:text-text-lighter focus:border-primary-dark focus:ring-4 focus:ring-primary-dark/15 disabled:opacity-60"
                />
            <div className="flex gap-2">
                {[0, 1, 2, 3, 4, 5].map((index) => (
                <input
                    key={index}
                    value={code[index] ?? ""}
                    maxLength={1}
                    inputMode="numeric"
                    className="h-12 w-10 rounded border text-center text-xl"
                    onChange={(event) => {
                    const digit = event.target.value.replace(/\D/g, "");
                    const nextCode = code.split("");

                    nextCode[index] = digit;
                    setValue("code", nextCode.join("").slice(0, 6), {
                        shouldValidate: true,
                    });
                    }}
                />
                ))}
            </div>

            {errors.code && (
                <p className="text-sm text-red-500">{errors.code.message}</p>
            )}

            <SubmitButton pending={isSubmitting} />

            {/* Registered field used by React Hook Form */}
            <input type="hidden" {...register("code")} />
            </form>
        </section>
         <div aria-hidden="true" className="pointer-events-none absolute z-0 bg-primary-dark opacity-40 blur-2xl w-40 h-40 top-0 right-0"></div>
            <div aria-hidden="true" className="pointer-events-none absolute z-0 bg-background opacity-60 blur-2xl w-40 h-40 bottom-0 left-0"></div>
        </section>
        <Toast/>
        </>
     );
}

function SubmitButton({ pending }: { pending: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="bg-primary-dark p-2 mt-2 w-full rounded-lg cursor-pointer"
    >
      {pending ? <Loader2 className="mx-auto animate-spin" /> : "Verify"}
    </button>
  );
}
 
export default VerifyAdmin;