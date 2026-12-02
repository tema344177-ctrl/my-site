"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/home", label: "홈 🏠", color: "bg-butter" },
  { href: "/letters", label: "편지 💌", color: "bg-pink" },
  { href: "/guestbook", label: "방명록 ✏️", color: "bg-sky" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="mb-10 flex flex-wrap gap-3">
      {items.map((item) => {
        const active =
          item.href === "/home"
            ? pathname === "/home"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`f-han rounded-full border-2 border-ink px-5 py-2 text-lg transition ${item.color} ${
              active
                ? "translate-x-0.5 translate-y-0.5 shadow-none"
                : "shadow-[3px_3px_0_var(--ink)] hover:-translate-y-0.5"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}