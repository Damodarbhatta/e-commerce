import { authOptions } from "@/lib/utils/auth";
import { getServerSession } from "next-auth";
import Dashboard from "@/components/elements/Dashboard";
import { redirect } from "next/navigation";
import React from "react";

const Page = async () => {
  const session = await getServerSession(authOptions);

  // Redirect if user is not logged in
  if (!session) redirect("/login");

  const user = {
    name: session.user.name || "User",
    email: session.user.email || "example@email.com",
    image: session.user.image || "https://via.placeholder.com/50",
  };

  return <Dashboard user={user} />;
};

export default Page;
