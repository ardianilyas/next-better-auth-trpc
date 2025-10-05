"use client"

/* eslint-disable @typescript-eslint/no-explicit-any */
import { signIn } from "@/lib/auth-client";
import { signInSchema, SignInSchema } from "@/lib/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form";

export default function SignIn() {
    const router = useRouter();
    const { register, handleSubmit, formState: { errors } } = useForm<SignInSchema>({
        resolver: zodResolver(signInSchema),
        defaultValues: { email: "", password: "" },
    });

    const mutation = useMutation({
        mutationFn: (data: SignInSchema) => signIn.email(data),
        onSuccess: (res) => {
            if (!res.error) {
                router.push('/');
            } else {
                alert(res.error.message);
            }
        },
        onError: (error: any) => {
            console.error("Sign-in error :", error.error?.message);
            alert("Error");
        }
    });

    const onSubmit = (data: SignInSchema) => {
        mutation.mutate(data);
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <input
              {...register("email")}
              type="email"
              placeholder="Email"
              className="border p-2 w-full"
            />
            {errors.email && <p className="text-red-500">{errors.email.message}</p>}
          </div>
          <div>
            <input
              {...register("password")}
              type="password"
              placeholder="Password"
              className="border p-2 w-full"
            />
            {errors.password && <p className="text-red-500">{errors.password.message}</p>}
          </div>
          <p>Dont have an account ? <Link href={"/sign-up"}>sign up</Link> here</p>
          <button
            type="submit"
            disabled={mutation.isPending}
            className="bg-blue-500 text-white p-2 w-full"
          >
            {mutation.isPending ? "Signing in..." : "Sign In"}
          </button>
          {mutation.error && <p className="text-red-500">{(mutation.error as any).message || "Sign-in failed"}</p>}
        </form>
    );
}