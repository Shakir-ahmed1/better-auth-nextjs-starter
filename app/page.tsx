import { headers } from "next/headers";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import NavBar from "@/components/NavBar";
import { requireAuth } from "@/lib/auth-helpers";

export default async function Home() {
  const session = await requireAuth()

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4">
      <h1 className="text-4xl font-bold">Twin Commerce</h1>
      <NavBar />
      <div className="mt-8 text-center">
        <p className="text-lg mb-4">User Name: {session?.user.name}</p>
        <p className="text-lg mb-4">User ID: {session?.user.id}</p>
      </div>
    </div>
  );
}