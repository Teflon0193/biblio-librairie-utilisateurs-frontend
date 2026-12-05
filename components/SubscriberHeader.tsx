
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Menu,
  X,
  ArrowLeft,
} from "lucide-react";
import { useState } from "react";

export default function SubscriberHeader() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = [
    {
      label: "Mon espace",
      href: "/abonne/espace",
      icon: LayoutDashboard,
    },
    {
      label: "Mes livres",
      href: "/abonne/espace#mes-livres",
      icon: BookOpen,
    },
    {
      label: "Mon abonnement",
      href: "/abonne/espace#mon-abonnement",
      icon: CreditCard,
    },
  ];

  function logout() {
    sessionStorage.removeItem("subscriber_token");
    sessionStorage.removeItem("subscriber_profile");

    setMenuOpen(false);
    router.replace("/#espace-lecteur");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#e7e2d7] bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[90px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">

        {/* LOGO */}
        <Link
          href="/abonne/espace"
          className="flex shrink-0 items-center"
          aria-label="Accueil espace abonné"
        >
          <img
            src="/logo-Noir.png"
            alt="Biblio-Librairie Grand Tambour"
            className="h-[150px] w-[170px] object-contain sm:w-[210px]"
          />
        </Link>

        {/* NAVIGATION DESKTOP */}
        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label="Navigation espace abonné"
        >
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-2 text-sm font-semibold text-[#79471F] transition hover:text-[#79471F]"
              >
                <Icon size={17} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* ACTIONS DESKTOP */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-lg border border-[#e6e0d5] px-4 py-2.5 text-sm font-medium text-[#79471F] transition hover:bg-[#f6f3ed]"
          >
            <ArrowLeft size={16} />
            Retour au site
          </Link>

          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-2 rounded-lg bg-[#50301D] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#79471F]"
          >
            <LogOut size={16} />
            Déconnexion
          </button>
        </div>

        {/* MENU MOBILE */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={
            menuOpen ? "Fermer le menu" : "Ouvrir le menu"
          }
          aria-expanded={menuOpen}
          aria-controls="subscriber-mobile-menu"
          className="rounded-lg border border-[#e6e0d5] p-3 text-[#50301D] lg:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* NAVIGATION MOBILE */}
      {menuOpen && (
        <nav
          id="subscriber-mobile-menu"
          className="border-t border-[#e7e2d7] bg-white px-5 py-5 lg:hidden"
        >
          <div className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-[#79471F] hover:bg-[#f6f3ed]"
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-[#79471F] hover:bg-[#f6f3ed]"
            >
              <ArrowLeft size={18} />
              Retour au site
            </Link>

            <button
              type="button"
              onClick={logout}
              className="flex w-full items-center gap-3 rounded-lg bg-[#50301D] px-4 py-3 text-sm font-semibold text-white"
            >
              <LogOut size={18} />
              Déconnexion
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
