
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

import {
  ArrowLeft,
  BookOpen,
  AlertCircle,
  Loader2,
} from "lucide-react";

const BASE = (
  process.env.NEXT_PUBLIC_SUBSCRIBER_API_URL ||
  "http://localhost:5000"
).replace(/\/+$/, "");

export default function LecturePage() {
  const params = useParams();
  const router = useRouter();

  const bookId = String(params.id || "");

  const [pdfUrl, setPdfUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    let objectUrl: string | null = null;

    async function loadPdf() {
      const token = sessionStorage.getItem(
        "subscriber_token"
      );

      if (!token) {
        router.replace("/#espace-lecteur");
        return;
      }

      try {
        const response = await fetch(
          `${BASE}/api/subscriber-ebooks/${encodeURIComponent(bookId)}/read`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
          }
        );

        if (
          response.status === 401 ||
          response.status === 403
        ) {
          throw new Error(
            "Votre session ou votre abonnement ne permet pas cette lecture."
          );
        }

        if (!response.ok) {
          const data = await response
            .json()
            .catch(() => ({}));

          throw new Error(
            data.message ||
              "Impossible de charger le livre."
          );
        }

        const blob = await response.blob();

        if (!blob.type.includes("pdf")) {
          throw new Error(
            "Le fichier reçu n'est pas un PDF."
          );
        }

        objectUrl = URL.createObjectURL(blob);

        if (active) {
          setPdfUrl(objectUrl);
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

    void loadPdf();

    return () => {
      active = false;

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [bookId, router]);

  return (
    <main className="min-h-screen bg-[#f5f3ee]">

      {/* BARRE DE LECTURE */}
      <div className="border-b border-[#e5dfd3] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">

          <Link
            href="/abonne/espace#mes-livres"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#50301D] hover:underline"
          >
            <ArrowLeft size={18} />
            Retour à mes livres
          </Link>

          <div className="flex items-center gap-2 text-[#50301D]">
            <BookOpen size={20} />

            <h1 className="font-display text-lg font-semibold">
              Lecture numérique
            </h1>
          </div>
        </div>
      </div>

      {/* CONTENU */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8">

        {loading && (
          <div className="flex min-h-[65vh] flex-col items-center justify-center gap-4 rounded-2xl bg-white">
            <Loader2
              size={36}
              className="animate-spin text-[#50301D]"
            />

            <p className="text-sm text-stone-600">
              Chargement de votre livre…
            </p>
          </div>
        )}

        {!loading && error && (
          <div
            role="alert"
            className="flex min-h-[40vh] flex-col items-center justify-center rounded-2xl border border-red-200 bg-white p-8 text-center"
          >
            <AlertCircle
              size={40}
              className="text-red-500"
            />

            <h2 className="mt-4 font-display text-2xl">
              Lecture indisponible
            </h2>

            <p className="mt-3 max-w-lg text-sm text-stone-600">
              {error}
            </p>

            <Link
              href="/abonne/espace"
              className="mt-6 rounded-lg bg-[#50301D] px-5 py-3 text-sm font-semibold text-white"
            >
              Retour à mon espace
            </Link>
          </div>
        )}

        {!loading && pdfUrl && (
          <div className="overflow-hidden rounded-xl border border-[#e5dfd3] bg-white shadow-sm">
            <iframe
              src={`${pdfUrl}#toolbar=1&navpanes=0`}
              title="Lecteur PDF"
              className="h-[80vh] min-h-[500px] w-full"
            />
          </div>
        )}
      </div>
    </main>
  );
}
