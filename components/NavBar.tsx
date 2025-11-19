"use client"
import { Button } from "./ui/button";
import { authClient } from "@/lib/auth-client";
import { redirect, useRouter } from "next/navigation";

export default function Navbar() {
    const router = useRouter();
    const handleSignOut = async () => {
        await authClient.signOut()
        router.push('/signin')
    }

    return (
                <Button type="submit" size="lg" onClick={handleSignOut}>
                    Logout
                </Button>
    )
}