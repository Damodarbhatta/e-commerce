import { getSessionUser } from "@/lib/actions/user/getSessionUser";
import { redirect } from "next/navigation";

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
  const user = await getSessionUser();
  if (!user) return redirect("/");
  return (
    <>
      <section className="flex sm:flex-row w-full h-[calc(100vh-4.8rem)]">
        <div className="w-full p-2">{children}</div>
      </section>
    </>
  );
};

export default DashboardLayout;
