import { requireAuth } from "@/lib/auth-helpers";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

export default async function ProtectedLayout({ children }: {children: ReactNode}) {
    const session = await requireAuth();

    if (!session) {
        redirect("/signin");
    }

    return <>{children}</>;
}
