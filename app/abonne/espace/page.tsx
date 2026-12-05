
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Download,
  Search,
  CalendarDays,
  ShieldCheck,
  ArrowUpRight,
  LibraryBig,
  X,
} from "lucide-react";

import type { Book } from "@/lib/api";

type Subscriber = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  category: "lecture" | "lecture_download";
  status: string;
  expires_at: string;
  can_read: boolean;
  can_download: boolean;
};

type Ebook = Book & {
  can_read?: boolean;
  can_download?: boolean;
};

const BASE = (
  process.env.NEXT_PUBLIC_SUBSCRIBER_API_URL ||
  "http://localhost:5000"
).replace(/\/+$/, "");

export default function EspaceAbonne() {
  const router = useRouter();

  const [subscriber, setSubscriber] =
    useState<Subscriber | null>(null);
  const [books, setBooks] = useState<Ebook[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [downloadingId, setDownloadingId] =
    useState<number | null>(null);

  useEffect(() => {
    let active = true;

    async function load() {
      const token = sessionStorage.getItem(
        "subscriber_token"
      );

      if (!token) {
        router.replace("/#espace-lecteur");
        return;
      }

      try {
        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const meResponse = await fetch(
          `${BASE}/api/subscriber-auth/me`,
          { headers, cache: "no-store" }
        );

        if (
          meResponse.status === 401 ||
          meResponse.status === 403
        ) {
          sessionStorage.removeItem("subscriber_token");
          sessionStorage.removeItem("subscriber_profile");
          router.replace("/#espace-lecteur");
          return;
        }

        const meData = await meResponse.json();

        if (!meResponse.ok || !meData.subscriber) {
          throw new Error(
            meData.message ||
              "Impossible de vérifier votre abonnement."
          );
        }

        const booksResponse = await fetch(
          `${BASE}/api/subscriber-ebooks`,
          { headers, cache: "no-store" }
        );

        if (
          booksResponse.status === 401 ||
          booksResponse.status === 403
        ) {
          throw new Error(
            "Votre abonnement ne permet pas d'accéder aux ebooks."
          );
        }

        const booksData = await booksResponse.json();

        if (!booksResponse.ok) {
          throw new Error(
            booksData.message ||
              "Impossible de charger les ebooks."
          );
        }

        if (active) {
          setSubscriber(meData.subscriber);
          setBooks(
            Array.isArray(booksData) ? booksData : []
          );
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Une erreur est survenue."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, [router]);

  const ebooks = useMemo(() => {
    const search = query.trim().toLocaleLowerCase("fr");

    return books.filter((book) =>
      `${book.title} ${book.author} ${book.category}`
        .toLocaleLowerCase("fr")
        .includes(search)
    );
  }, [books, query]);

  const canDownload =
    subscriber?.can_download === true;

  const expiry = subscriber?.expires_at
    ? new Date(
        subscriber.expires_at
      ).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Non renseignée";

  async function downloadEbook(book: Ebook) {
    const token = sessionStorage.getItem(
      "subscriber_token"
    );

    if (!token || !canDownload) return;

    setDownloadingId(book.id);
    setError("");

    try {
      const response = await fetch(
        `${BASE}/api/subscriber-ebooks/${book.id}/download`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        }
      );

      if (!response.ok) {
        const data = await response
          .json()
          .catch(() => ({}));

        throw new Error(
          data.message ||
            "Téléchargement impossible."
        );
      }

      const blob = await response.blob();

      if (!blob.type.includes("pdf")) {
        throw new Error(
          "Le serveur n'a pas retourné un PDF."
        );
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `ebook-${book.id}.pdf`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 1000);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue."
      );
    } finally {
      setDownloadingId(null);
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-[#faf8f3] text-[#79471F]">
        Chargement de votre espace abonné…
      </main>
    );
  }

  if (error && !subscriber) {
    return (
      <main className="mx-auto min-h-[60vh] max-w-4xl px-6 py-16">
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700"
        >
          {error}
        </p>

        <button
          onClick={() => window.location.reload()}
          className="mt-5 font-semibold text-[#50301D] underline"
        >
          Réessayer
        </button>
      </main>
    );
  }

  if (!subscriber) return null;

  return (
    <main className="min-h-screen bg-[#faf8f3] text-[#50301D]">

      {/* BIENVENUE */}
      <section className="bg-[radial-gradient(ellipse_at_top_right,#79471F_0%,#50301D_48%,#50301D_100%)] text-white">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4b37a]/60 px-4 py-2 text-xs font-bold uppercase tracking-[.14em] text-[#f3d9a8]">
            <ShieldCheck size={16} />
            Espace abonné
          </span>

          <h1 className="mt-5 font-display text-3xl font-semibold sm:text-5xl">
            Bienvenue, {subscriber.first_name} !
          </h1>

          <p className="mt-4 max-w-xl text-white/80">
            Découvrez et consultez les livres numériques
            disponibles dans votre bibliothèque.
          </p>

          <div
            id="mon-abonnement"
            className="mt-9 grid scroll-mt-32 gap-4 sm:grid-cols-3"
          >
            <div className="rounded-xl border border-white/15 bg-white/10 p-5">
              <p className="text-xs uppercase tracking-widest text-[#e7c68c]">
                Votre formule
              </p>

              <p className="mt-2 text-lg font-semibold">
                {canDownload
                  ? "Lecture & téléchargement"
                  : "Lecture en ligne"}
              </p>
            </div>

            <div className="rounded-xl border border-white/15 bg-white/10 p-5">
              <p className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#e7c68c]">
                <CalendarDays size={15} />
                Valable jusqu'au
              </p>

              <p className="mt-2 text-lg font-semibold">
                {expiry}
              </p>
            </div>

            <div className="rounded-xl border border-white/15 bg-white/10 p-5">
              <p className="text-xs uppercase tracking-widest text-[#e7c68c]">
                Votre bibliothèque
              </p>

              <p className="mt-2 text-lg font-semibold">
                {books.length} livre
                {books.length !== 1 ? "s" : ""} numérique
                {books.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* COLLECTION */}
      <section
        id="mes-livres"
        className="mx-auto max-w-7xl scroll-mt-28 px-5 py-12 sm:px-8 md:py-16"
      >
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#79471F]">
              Votre collection numérique
            </p>

            <h2 className="mt-2 font-display text-3xl sm:text-4xl">
              Livres disponibles
            </h2>

            <p className="mt-2 text-sm text-stone-600">
              {ebooks.length} ebook
              {ebooks.length !== 1 ? "s" : ""} trouvé
              {ebooks.length !== 1 ? "s" : ""}
            </p>
          </div>

          <div className="relative w-full sm:w-80">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-600"
            />

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un ebook…"
              className="w-full rounded-xl border border-[#e1dacb] bg-white py-3 pl-11 pr-10 outline-none focus:border-[#b48a52]"
            />

            {query && (
              <button
                type="button"
                aria-label="Effacer la recherche"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-600"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        {ebooks.length === 0 ? (
          <div className="mt-9 rounded-2xl border border-[#e5dfd3] bg-white px-6 py-14 text-center">
            <LibraryBig
              size={36}
              className="mx-auto text-[#79471F]"
            />

            <p className="mt-4 text-stone-600">
              Aucun ebook disponible pour le moment.
            </p>
          </div>
        ) : (
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {ebooks.map((book) => (
              <article
                key={book.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#e9e3d7] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <Link
                  href={`/livres/${book.id}`}
                  className="flex h-56 items-center justify-center bg-[#eeeae0] p-5"
                >
                  {book.cover_url ? (
                    <img
                      src={book.cover_url}
                      alt={`Couverture de ${book.title}`}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <BookOpen
                      size={65}
                      strokeWidth={1.2}
                      className="text-[#79471F]"
                    />
                  )}
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#79471F]">
                    {book.category || "Livre numérique"}
                  </span>

                  <h3 className="mt-2 line-clamp-2 font-display text-xl font-semibold">
                    {book.title}
                  </h3>

                  <p className="mt-2 text-sm text-stone-600">
                    {book.author}
                  </p>

                  <div className="mt-auto grid gap-2 pt-6">
                    <Link
                      href={`/lecture/${book.id}`}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#50301D] px-4 py-3 text-sm font-semibold text-white hover:bg-[#79471F]"
                    >
                      <BookOpen size={16} />
                      Lire en ligne
                    </Link>

                    {canDownload ? (
                      <button
                        type="button"
                        disabled={downloadingId !== null}
                        onClick={() => downloadEbook(book)}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#c8ac79] bg-[#faf6ee] px-4 py-3 text-sm font-semibold text-[#765b32] transition hover:bg-[#f0e5d1] disabled:opacity-60"
                      >
                        <Download size={16} />
                        {downloadingId === book.id
                          ? "Téléchargement…"
                          : "Télécharger le PDF"}
                      </button>
                    ) : (
                      <p className="rounded-lg bg-[#f5f2ec] px-3 py-3 text-center text-xs text-stone-600">
                        <Download
                          size={13}
                          className="mr-1 inline"
                        />
                        Téléchargement non inclus
                      </p>
                    )}

                    <Link
                      href={`/livres/${book.id}`}
                      className="mt-1 inline-flex items-center justify-center gap-1 text-xs font-semibold text-[#79471F] hover:underline"
                    >
                      Voir les détails
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
