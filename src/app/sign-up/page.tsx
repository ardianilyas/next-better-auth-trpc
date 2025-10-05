/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { signUp } from "@/lib/auth-client";
import { signUpSchema, SignUpSchema } from "@/lib/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form";

export default function SignUp() {
    const router = useRouter();
    const { register, handleSubmit, formState: { errors } } = useForm<SignUpSchema>({
        resolver: zodResolver(signUpSchema),
        defaultValues: { name: "", email: "", password: "" },
    });

    const mutation = useMutation({
        mutationFn: (data: SignUpSchema) => signUp.email(data),
        onSuccess: (res) => {
            if (!res.error) {
                router.push('/');
            } else {
                alert(res.error.message);
            }
        },
        onError: (error: any) => {
            console.error("Sign-up error :", error.error?.message);
            alert("Error");
        }
    });

    const onSubmit = (data: SignUpSchema) => {
        mutation.mutate(data);
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <input
              {...register("name")}
              placeholder="Name"
              className="border p-2 w-full"
            />
            {errors.name && <p className="text-red-500">{errors.name.message}</p>}
          </div>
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
          <button
            type="submit"
            disabled={mutation.isPending}
            className="bg-blue-500 text-white p-2 w-full"
          >
            {mutation.isPending ? "Signing up..." : "Sign Up"}
          </button>
          {mutation.error && <p className="text-red-500">{(mutation.error as any).message || "Sign-up failed"}</p>}
        </form>
    );
}