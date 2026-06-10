"use client";

import Link from "next/link";

const menus = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Trust", href: "/trust-registration" },
  { name: "Society", href: "/society-registration" },
  { name: "Section 8", href: "/section8-company" },
  { name: "12A", href: "/12a-registration" },
  { name: "80G", href: "/80g-registration" },
  { name: "CSR-1", href: "/csr-1-registration" },
  { name: "NGO Darpan", href: "/ngo-darpan" },
  { name: "News", href: "/news" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 shadow-xl">

      <div className="max-w-7xl mx-auto px-4">

        <div className="flex items-center justify-center h-16">

          <ul className="hidden lg:flex items-center gap-8 text-white">

            {menus.map((menu) => (
              <li key={menu.name}>
                <Link
                  href={menu.href}
                  className="
                    relative
                    hover:text-cyan-400
                    transition-all
                    duration-300
                    after:absolute
                    after:left-0
                    after:-bottom-2
                    after:h-[2px]
                    after:w-0
                    after:bg-cyan-400
                    after:transition-all
                    hover:after:w-full
                  "
                >
                  {menu.name}
                </Link>
              </li>
            ))}

          </ul>

          <div className="lg:hidden text-white font-semibold">
            ☰ Menu
          </div>

        </div>

      </div>

    </nav>
  );
}