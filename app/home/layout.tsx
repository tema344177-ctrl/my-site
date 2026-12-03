import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE_NAME, expectedToken } from "../auth";

async function Guard({ children }: { children: React.ReactNode }) {
  const store = await cookies();
  const token = expectedToken();

  if (!token || store.get(COOKIE_NAME)?.value !== token) {
    redirect("/");
  }

  return <>{children}</>;
}

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={null}>
      <Guard>{children}</Guard>
    </Suspense>
  );
}