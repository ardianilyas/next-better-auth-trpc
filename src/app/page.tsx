"use client";

import { useSession } from "@/lib/auth-client";
import { trpc } from "@/utils/trpc";

export default function HomePage() {
  const { data } = useSession();
  console.log(data?.user);
  
  const hello = trpc.example.hello.useQuery({ name: data?.user?.name || "from TRPC" });

  if (hello.isLoading) return <p>Loading...</p>;
  if (hello.error) return <p>Error: {hello.error.message}</p>;

  return <h1>{hello.data?.greeting}</h1>;
}