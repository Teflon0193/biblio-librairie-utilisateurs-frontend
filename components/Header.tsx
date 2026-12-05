
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LogOut, Menu, X } from "lucide-react";
import { getToken } from "@/lib/api";

const navigation = [
  { href: "/", label: "Accueil" },
  { href: "/#catalogue", label: "Catalogue" },
  { href: "/infos-pratiques", label: "Infos pratiques" },
  { href: "/#espace-lecteur", label: "Espace lecteur" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const [logged, setLogged] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      setLogged(Boolean(getToken()));
    };

    checkAuth();

    window.addEventListener("storage", checkAuth);
    window.addEventListener("focus", checkAuth);

    return () => {
      window.removeEventListener("storage", checkAuth);
      window.removeEventListener("focus", checkAuth);
    };
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  function logout() {
    localStorage.removeItem("biblio_token");
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setLogged(false);
    setMenuOpen(false);

    router.push("/");
    router.refresh();
  }

  const active = (href: string) =>
    href === "/"
      ? pathname === "/"
      : href.startsWith("/#")
        ? false
        : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-[#ece7dc] bg-[#fffefa]/95 shadow-sm backdrop-blur-xl">

      {/* BARRE DE NAVIGATION : HAUTEUR FIXE 90 PX */}
      <div className="shell flex h-[90px] items-center justify-between gap-5">

        {/* LOGO AGRANDI SANS AGRANDIR LA BARRE */}
        <Link
          href="/"
          aria-label="Accueil Biblio-Librairie Grand Tambour"
          className="relative flex h-[90px] w-[230px] shrink-0 items-center justify-center sm:w-[290px] lg:w-[330px]"
        >
          <img
            src="/logo-Noir.png"
            alt="Biblio-Librairie Grand Tambour"
            className="block h-[120px] w-full object-contain transition-transform duration-300 scale-[1.3] sm:scale-[1.4] lg:scale-[1.55]"
          />
        </Link>

        {/* MENU DESKTOP */}
        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label="Navigation principale"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                active(item.href) ? "page" : undefined
              }
              className={`border-b-2 py-3 text-sm font-medium transition ${
                active(item.href)
                  ? "border-[#CD935B] text-[#50301D]"
                  : "border-transparent text-[#35271D] hover:border-[#CD935B]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* BOUTON MENU MOBILE */}
        <button
          type="button"
          aria-label={
            menuOpen ? "Fermer le menu" : "Ouvrir le menu"
          }
          aria-expanded={menuOpen}
          aria-controls="biblio-mobile-menu"
          onClick={() => setMenuOpen((value) => !value)}
          className="relative z-10 rounded-lg border border-[#e4dfd3] p-3 text-[#50301D] lg:hidden"
        >
          {menuOpen ? (
            <X size={22} />
          ) : (
            <Menu size={22} />
          )}
        </button>
      </div>

      {/* MENU MOBILE */}
      {menuOpen && (
        <nav
          id="biblio-mobile-menu"
          aria-label="Navigation mobile"
          className="relative z-20 border-t border-[#ece7dc] bg-white px-6 py-4 shadow-lg lg:hidden"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-4 py-3 text-sm font-semibold text-[#50301D] hover:bg-[#f7f2e8]"
            >
              {item.label}
            </Link>
          ))}

          {!logged && (
            <Link
              href="/#espace-lecteur"
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-4 py-3 text-sm font-semibold text-[#50301D] hover:bg-[#f7f2e8]"
            >
              Se connecter
            </Link>
          )}

          {logged && (
            <button
              type="button"
              onClick={logout}
              className="flex w-full items-center gap-2 rounded-lg px-4 py-3 text-left text-sm font-semibold text-[#50301D] hover:bg-[#f7f2e8]"
            >
              <LogOut size={17} />
              Déconnexion
            </button>
          )}
        </nav>
      )}
    </header>
  );
}
