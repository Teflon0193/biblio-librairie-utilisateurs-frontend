
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Book, request } from "@/lib/api";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
} from "lucide-react";

// Type du livre avec les champs de langue possibles
type BookDetails = Book & {
  language?: string | null;
  langue?: string | null;
};

// Vérifier si le code est un ISBN valide
function isValidISBN(value: string): boolean {
  if (/^\d{13}$/.test(value)) {
    const sum = value.split("").reduce(
      (total, digit, index) =>
        total +
        Number(digit) * (index % 2 === 0 ? 1 : 3),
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

// Récupérer la couverture du livre
function getBookCover(
  book: BookDetails
): string | null {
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

// Récupérer la langue du livre
function getBookLanguage(book: BookDetails): string {
  const language =
    book.language?.trim() ||
    book.langue?.trim();

  return language || "Non renseignée";
}

// Affichage de la couverture
function BookCover({
  book,
}: {
  book: BookDetails;
}) {
  const imageUrl = getBookCover(book);

  const [imageError, setImageError] =
    useState(false);

  useEffect(() => {
    setImageError(false);
  }, [imageUrl]);

  return (
    <div className="flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-xl border border-[#e4dfd3] bg-[#e8e1d3] shadow-sm">
      {imageUrl && !imageError ? (
        <img
          src={imageUrl}
          alt={`Couverture de ${book.title}`}
          onError={() => setImageError(true)}
          className="h-full w-full object-contain p-3"
        />
      ) : (
        <BookOpen
          size={90}
          strokeWidth={1.3}
          className="text-[#79471F]"
        />
      )}
    </div>
  );
}

export default function Details() {
  const params = useParams();

  const id = Array.isArray(params.id)
    ? params.id[0]
    : params.id;

  const [book, setBook] =
    useState<BookDetails | null>(null);

  const [error, setError] = useState("");
  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    let active = true;

    setLoading(true);
    setError("");
    setBook(null);

    request<BookDetails>(`/books/${id}`)
      .then((data) => {
        if (active) {
          setBook(data);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Impossible de charger cet ouvrage."
          );
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [id]);

  return (
    <main className="min-h-[70vh] bg-[#faf8f4]">
      <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 md:py-14 lg:py-16">

        {/* RETOUR AU CATALOGUE */}
        <Link
          href="/#catalogue"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-[#79471F] transition-colors hover:text-[#50301D] hover:underline"
        >
          <ArrowLeft size={17} />
          Retour au catalogue
        </Link>

        {/* CHARGEMENT */}
        {loading && (
          <div className="flex min-h-[300px] items-center justify-center">
            <p className="text-sm text-stone-600">
              Chargement de l'ouvrage...
            </p>
          </div>
        )}

        {/* ERREUR */}
        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6">
            <p className="text-sm text-red-700">
              {error}
            </p>
          </div>
        )}

        {/* DÉTAILS DU LIVRE */}
        {!loading && !error && book && (
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[280px_minmax(0,1fr)] md:gap-10 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-14">

            {/* COUVERTURE */}
            <div className="mx-auto w-full max-w-[320px] md:mx-0">
              <BookCover book={book} />
            </div>

            {/* INFORMATIONS DU LIVRE */}
            <div className="min-w-0 w-full">

              {/* CATÉGORIE */}
              <span className="inline-flex rounded-full bg-[#F4E9DC] px-4 py-1.5 text-xs font-semibold text-[#79471F]">
                {book.category || "Non classé"}
              </span>

              {/* TITRE */}
              <h1 className="mt-5 break-words text-3xl font-bold leading-tight tracking-tight text-[#50301D] sm:text-4xl lg:text-5xl">
                {book.title}
              </h1>

              {/* AUTEUR */}
              <p className="mt-3 text-lg text-stone-600 sm:text-xl">
                {book.author ||
                  "Auteur non renseigné"}
              </p>

              {/* INFORMATIONS PRINCIPALES */}
              <div className="my-7 space-y-4 border-y border-stone-200 py-6 text-sm sm:text-[15px]">

                {/* ANNÉE */}
                <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-3 sm:grid-cols-[170px_minmax(0,1fr)]">
                  <span className="font-semibold text-[#50301D]">
                    Année :
                  </span>

                  <span className="text-stone-600">
                    {book.year || "Non renseignée"}
                  </span>
                </div>

                {/* ISBN / CODE-BARRES */}
                <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-3 sm:grid-cols-[170px_minmax(0,1fr)]">
                  <span className="font-semibold text-[#50301D]">
                    ISBN / Code-barres :
                  </span>

                  <span className="min-w-0 break-all text-stone-600">
                    {book.isbn || "Non renseigné"}
                  </span>
                </div>

                {/* ÉDITEUR */}
                <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-3 sm:grid-cols-[170px_minmax(0,1fr)]">
                  <span className="font-semibold text-[#50301D]">
                    Éditeur :
                  </span>

                  <span className="min-w-0 break-words text-stone-600">
                    {book.publisher?.trim() ||
                      "Non renseigné"}
                  </span>
                </div>

                {/* PAYS */}
                <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-3 sm:grid-cols-[170px_minmax(0,1fr)]">
                  <span className="font-semibold text-[#50301D]">
                    Pays :
                  </span>

                  <span className="min-w-0 break-words text-stone-600">
                    {book.country?.trim() ||
                      "Non renseigné"}
                  </span>
                </div>

                {/* LANGUE */}
                <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-3 sm:grid-cols-[170px_minmax(0,1fr)]">
                  <span className="font-semibold text-[#50301D]">
                    Langue :
                  </span>

                  <span className="min-w-0 break-words text-stone-600">
                    {getBookLanguage(book)}
                  </span>
                </div>

                {/* VERSION NUMÉRIQUE */}
                <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-3 sm:grid-cols-[170px_minmax(0,1fr)]">
                  <span className="font-semibold text-[#50301D]">
                    Version numérique :
                  </span>

                  <span
                    className={
                      book.has_ebook
                        ? "font-medium text-green-700"
                        : "text-stone-600"
                    }
                  >
                    {book.has_ebook
                      ? "Disponible"
                      : "Non disponible"}
                  </span>
                </div>
              </div>

              {/* DESCRIPTION */}
              <div className="mt-7">
                <h2 className="mb-4 text-xl font-bold text-[#50301D] sm:text-2xl">
                  À propos de ce livre
                </h2>

                <p className="max-w-2xl whitespace-pre-line break-words text-[15px] leading-8 text-stone-600">
                  {book.description?.trim() ||
                    "Description à venir."}
                </p>
              </div>

              {/* LECTURE NUMÉRIQUE */}
              {book.has_ebook ? (
                <Link
                  href={`/lecture/${book.id}`}
                  className="mt-8 inline-flex items-center justify-center gap-3 rounded-lg bg-[#79471F] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#50301D]"
                >
                  <BookOpen size={18} />
                  Lire l'ebook
                  <ArrowRight size={17} />
                </Link>
              ) : (
                <p className="mt-8 rounded-lg border border-[#e6e2d8] bg-[#f3f0e9] px-5 py-4 text-sm leading-6 text-stone-600">
                  Ce livre est consultable dans
                  le catalogue, sans ebook associé
                  pour le moment.
                </p>
              )}

            </div>
          </div>
        )}

        {/* LIVRE INTROUVABLE */}
        {!loading && !error && !book && (
          <div className="rounded-xl border border-[#e6e2d8] bg-white p-6 text-sm text-stone-600">
            Cet ouvrage est introuvable.
          </div>
        )}

      </div>
    </main>
  );
}
