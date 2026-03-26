import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export function getServerAuthSession() {
  return getServerSession(authOptions);
}

export async function getAuthUser() {
  const session = await getServerAuthSession();
  return session?.user;
}

export function requireAuth(role?: "admin" | "customer") {
  return async () => {
    const user = await getAuthUser();
    if (!user) {
      redirect("/login");
    }
    if (role === "admin" && user?.role !== "admin") {
      redirect("/");
    }
  };
}
