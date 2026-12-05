
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { Book, request } from "@/lib/api";
import SidebarLogin from "../components/SidebarLogin";

import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  Search,
  X,
  Clock3,
} from "lucide-react";

const featuredCategories = [
  "Tous",
  "Roman",
  "Essai",
  "Poésie",
  "Histoire",
  "Jeunesse",
];

// Vérifie la structure d'un ISBN-10 ou ISBN-13
function isValidISBN(value: string): boolean {
  if (/^\d{13}$/.test(value)) {
    const sum = value
      .split("")
      .reduce(
        (total, digit, index) =>
          total + Number(digit) * (index % 2 === 0 ? 1 : 3),
        0
      );

    return sum % 10 === 0;
  }

  if (/^\d{9}[\dX]$/.test(value)) {
    const sum = value.split("").reduce(
      (total, digit, index) => {
        const number =
          digit === "X" ? 10 : Number(digit);

        return total + number * (10 - index);
      },
      0
    );

    return sum % 11 === 0;
  }

  return false;
}

// Récupère la couverture du livre
function getBookCover(book: Book): string | null {
  if (book.cover_url?.trim()) {
    return book.cover_url.trim();
  }

  const isbn = book.isbn
    ?.replace(/[-\s]/g, "")
    .toUpperCase();

  if (isbn && isValidISBN(isbn)) {
    return `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg?default=false`;
  }

  return null;
}

// Affichage de la couverture
function BookCover({ book }: { book: Book }) {
  const imageUrl = getBookCover(book);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [imageUrl]);

  if (imageUrl && !failed) {
    return (
      <img
        src={imageUrl}
        alt={`Couverture de ${book.title}`}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-contain p-5 transition duration-500 group-hover:scale-105"
      />
    );
  }

  return (
    <div className="relative flex h-[205px] w-[148px] flex-col justify-between rounded-r-md border-l-[9px] border-black/10 bg-[#50301D] px-4 py-5 text-center shadow-[12px_15px_20px_rgba(0,0,0,.2)] transition duration-500 group-hover:-translate-y-1 group-hover:rotate-[-2deg]">
      <div className="text-[9px] uppercase tracking-widest text-[#e6d3ad]">
        Biblio Librairie
      </div>

      <div className="break-words font-display text-xl leading-tight text-white">
        {book.title}
      </div>

      <div className="text-[10px] text-[#e6d3ad]">
        {book.author}
      </div>
    </div>
  );
}

export default function Home() {
  const [books, setBooks] = useState<Book[]>([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tous");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;

    request<Book[]>("/books")
      .then((data) => {
        if (alive) {
          setBooks(Array.isArray(data) ? data : []);
        }
      })
      .catch((e: unknown) => {
        if (alive) {
          setError(
            e instanceof Error
              ? e.message
              : "Erreur de connexion"
          );
        }
      })
      .finally(() => {
        if (alive) {
          setLoading(false);
        }
      });

    return () => {
      alive = false;
    };
  }, []);

  // Catégories réellement présentes
  const categories = useMemo(() => {
    const actual = Array.from(
      new Set(
        books
          .map((book) => book.category)
          .filter(Boolean)
      )
    ) as string[];

    return [
      "Tous",
      ...featuredCategories
        .slice(1)
        .filter((item) => actual.includes(item)),
      ...actual.filter(
        (item) => !featuredCategories.includes(item)
      ),
    ];
  }, [books]);

  // Recherche et filtres
  const filtered = useMemo(() => {
    return books.filter((book) => {
      const searchText =
        `${book.title} ${book.author} ${book.category}`
          .toLocaleLowerCase("fr");

      const matchesQuery = searchText.includes(
        query.trim().toLocaleLowerCase("fr")
      );

      const matchesCategory =
        category === "Tous" ||
        book.category === category;

      return matchesQuery && matchesCategory;
    });
  }, [books, query, category]);

  return (
    <main className="min-h-screen bg-[#fbfaf7] text-[#35271D]">

      {/* BANNIÈRE D'ACCUEIL */}
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_75%_25%,#79471F_0%,#50301D_43%,#50301D_100%)] text-white">

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 lg:min-h-[525px] lg:grid-cols-[1fr_1fr] lg:py-20">

          {/* TEXTE D'ACCUEIL */}
          <div className="relative z-10">

            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfa766] px-5 py-2 text-xs font-semibold tracking-[.18em] text-[#f2d7a5]">
              <BookOpen size={16} />
              SAVOIR · CULTURE · PARTAGE
            </span>

            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.08] md:text-6xl">
              Bienvenue à la
              <span className="block text-[#eac38c]">
                Biblio-Librairie Grand Tambour
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/90 md:text-lg">
              Découvrez une riche collection de livres
              physiques et numériques pour apprendre,
              s’informer et s’inspirer.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <a
                href="#catalogue"
                className="inline-flex items-center gap-3 rounded-xl bg-[#CD935B] px-6 py-3.5 font-semibold text-[#50301D] transition hover:bg-[#E0B58C]"
              >
                <BookOpen size={18} />
                Explorer le catalogue
                <ArrowRight size={18} />
              </a>

              <Link
                href="/infos-pratiques"
                className="inline-flex items-center gap-3 rounded-xl border border-white/70 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                En savoir plus
                <ArrowRight size={18} />
              </Link>

            </div>
          </div>

          {/* LOGO OFFICIEL - AFFICHAGE COMPLET */}
          <div className="relative mx-auto flex w-full max-w-[600px] items-center justify-center">

            <div className="flex min-h-[320px] w-full items-center justify-center rounded-2xl bg-white/5 p-5 sm:min-h-[390px] sm:p-8 lg:min-h-[450px]">

              <img
                src="/logob.png"
                alt="Logo officiel Biblio-Librairie Grand Tambour"
                className="block h-auto max-h-[480px] w-full max-w-[560px] object-contain"
                style={{
                  objectPosition: "center",
                }}
              />

            </div>
          </div>

        </div>
      </section>

      {/* CATALOGUE + CONNEXION */}
      <section
        id="catalogue"
        className="mx-auto max-w-7xl scroll-mt-28 px-6 pb-24 pt-24"
      >

        <div className="mb-12">

          <div className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[.23em] text-[#79471F]">
            <span className="h-px w-8 bg-[#b58c56]" />
            Notre bibliothèque
          </div>

          <h2 className="font-display text-4xl tracking-tight md:text-5xl">
            Nos livres à{" "}
            <em className="text-[#79471F]">
              découvrir
            </em>
          </h2>

          <p className="mt-4 text-[#594A3D]">
            Parcourez notre collection et laissez-vous
            inspirer par votre prochaine lecture.
          </p>

        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">

          {/* COLONNE GAUCHE : LIVRES */}
          <div className="min-w-0">

            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

              <h3 className="font-display text-2xl text-[#50301D]">
                Catalogue des ouvrages
              </h3>

              {/* RECHERCHE */}
              
            </div>

            {/* CATÉGORIES */}
            <div className="mb-8 flex flex-wrap gap-2">

              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`rounded-full px-5 py-2.5 text-xs font-semibold transition ${
                    category === item
                      ? "bg-[#50301D] text-white shadow-md"
                      : "border border-[#e7e2d9] bg-white text-[#594A3D] hover:border-[#50301D]"
                  }`}
                >
                  {item}
                </button>
              ))}

            </div>

            {/* ERREUR */}
            {error && (
              <div
                role="alert"
                className="mb-7 rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700"
              >
                Impossible de charger le catalogue :{" "}
                {error}.
              </div>
            )}

            {/* CHARGEMENT */}
            {loading && (
              <div className="grid gap-6 sm:grid-cols-2">
                {Array.from(
                  { length: 4 },
                  (_, index) => (
                    <div
                      key={index}
                      className="animate-pulse rounded-2xl border border-[#eee9df] bg-white p-4"
                    >
                      <div className="h-64 rounded-lg bg-[#f0ece4]" />
                      <div className="mt-5 h-4 w-3/4 rounded bg-[#f0ece4]" />
                      <div className="mt-3 h-3 w-1/2 rounded bg-[#f0ece4]" />
                    </div>
                  )
                )}
              </div>
            )}

            {/* AUCUN LIVRE */}
            {!loading &&
              !error &&
              filtered.length === 0 && (
                <div className="rounded-2xl border border-dashed border-[#d8d2c5] bg-white px-6 py-16 text-center">

                  <Search
                    size={30}
                    className="mx-auto text-[#79471F]"
                  />

                  <h3 className="mt-4 font-display text-2xl">
                    Aucun ouvrage trouvé
                  </h3>

                  <p className="mt-2 text-sm text-[#594A3D]">
                    Essayez une autre recherche ou une autre
                    catégorie.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setCategory("Tous");
                    }}
                    className="mt-5 text-sm font-bold text-[#50301D] underline underline-offset-4"
                  >
                    Réinitialiser les filtres
                  </button>

                </div>
              )}

            {/* LISTE DES LIVRES */}
            {!loading &&
              !error &&
              filtered.length > 0 && (
                <>

                  <div className="mb-5 text-xs text-[#594A3D]">
                    {filtered.length} ouvrage
                    {filtered.length > 1 ? "s" : ""} affiché
                    {filtered.length > 1 ? "s" : ""}
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">

                    {filtered.map((book, index) => (
                      <article
                        key={book.id}
                        className="group overflow-hidden rounded-2xl border border-[#ece7dc] bg-white shadow-[0_5px_20px_rgba(80,48,29,.035)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(80,48,29,.1)]"
                      >

                        <Link
                          href={`/livres/${book.id}`}
                          className="block"
                        >

                          <div
                            className={`relative flex h-[270px] items-center justify-center overflow-hidden ${
                              [
                                "bg-[#F4E9DC]",
                                "bg-[#e7dccb]",
                                "bg-[#F4E9DC]",
                                "bg-[#e9ded9]",
                              ][index % 4]
                            }`}
                          >

                            <BookCover book={book} />

                            <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#79471F]">
                              {book.category || "Livre"}
                            </span>

                          </div>
                        </Link>

                        <div className="p-5">

                          <div className="mb-2 text-[11px] font-medium text-[#79471F]">
                            {book.year || "Collection"}
                            {book.has_ebook
                              ? " · Ebook disponible"
                              : ""}
                          </div>

                          <Link
                            href={`/livres/${book.id}`}
                            className="block min-h-[56px] font-display text-[21px] leading-7 text-[#50301D] transition hover:text-[#79471F]"
                          >
                            {book.title}
                          </Link>

                          <p className="mt-2 truncate text-sm text-[#594A3D]">
                            {book.author}
                          </p>

                          <div className="mt-5 border-t border-[#eeeae2] pt-4">

                            <Link
                              href={`/livres/${book.id}`}
                              className="inline-flex items-center gap-2 text-xs font-bold text-[#79471F] transition group-hover:gap-3"
                            >
                              Voir les détails
                              <ArrowUpRight size={16} />
                            </Link>

                          </div>
                        </div>

                      </article>
                    ))}

                  </div>
                </>
              )}

          </div>

          {/* COLONNE DROITE : CONNEXION */}
          <div className="lg:sticky lg:top-24">
            <SidebarLogin
              searchValue={query}
              onSearch={(value: string) =>
                setQuery(value)
              }
            />
          </div>

        </div>
      </section>

      {/* INFORMATIONS PRATIQUES */}
      <section className="bg-[#f1eee7]">

        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-[1fr_auto] md:items-center">

          <div>

            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.2em] text-[#79471F]">
              <Clock3 size={16} />
              À votre service
            </div>

            <h2 className="font-display text-4xl text-[#50301D] md:text-5xl">
              Votre bibliothèque,
              <br />
              <em>
                votre espace de découverte.
              </em>
            </h2>

            <p className="mt-5 max-w-xl leading-7 text-[#594A3D]">
              Découvrez les modalités d'inscription,
              les conditions de consultation et toutes
              les informations utiles pour profiter de
              nos ressources.
            </p>

          </div>

          <Link
            href="/infos-pratiques"
            className="inline-flex w-fit items-center gap-3 rounded-full bg-[#50301D] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#79471F]"
          >
            Consulter les infos pratiques
            <ChevronRight size={17} />
          </Link>

        </div>
      </section>

    </main>
  );
}
