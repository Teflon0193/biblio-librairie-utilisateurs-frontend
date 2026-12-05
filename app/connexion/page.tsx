
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { request } from "@/lib/api";

const SUBSCRIBER_API_URL = (
  process.env.NEXT_PUBLIC_SUBSCRIBER_API_URL ||
  "http://localhost:5000"
).replace(/\/+$/, "");

type AccountType = "reader" | "admin";

type LoginResponse = {
  token: string;
  subscriber?: {
    id: number;
    first_name?: string;
    last_name?: string;
    email: string;
    category?: string;
    expires_at?: string;
  };
  message?: string;
};

export default function Connexion() {
  const router = useRouter();

  const [accountType, setAccountType] =
    useState<AccountType>("reader");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(
    e: FormEvent<HTMLFormElement>
  ): Promise<void> {
    e.preventDefault();

    setBusy(true);
    setError("");

    try {
      if (accountType === "reader") {
        // Authentification des abonnés
        const response = await fetch(
          `${SUBSCRIBER_API_URL}/api/subscriber-auth/login`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: email.trim().toLowerCase(),
              password,
            }),
          }
        );

        const data: LoginResponse =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Adresse e-mail ou mot de passe incorrect."
          );
        }

        if (!data.token) {
          throw new Error(
            "Le serveur n'a pas retourné de session."
          );
        }

        // Session propre aux abonnés
        sessionStorage.setItem(
          "subscriber_token",
          data.token
        );

        if (data.subscriber) {
          sessionStorage.setItem(
            "subscriber_profile",
            JSON.stringify(data.subscriber)
          );
        }

        // Redirection vers le catalogue
        router.push("/#catalogue");
        router.refresh();
      } else {
        // Ancienne authentification administrateur
        const result = await request<{
          token: string;
        }>("/auth/login", {
          method: "POST",
          body: JSON.stringify({
            email,
            password,
          }),
        });

        localStorage.setItem(
          "biblio_token",
          result.token
        );

        router.push("/administration");
        router.refresh();
      }
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="shell py-20">
      <div className="card max-w-md mx-auto p-8">
        <h1 className="text-3xl font-bold mb-2">
          Connexion
        </h1>

        <p className="text-stone-600 mb-8">
          Accédez à votre espace lecteur ou
          administrateur.
        </p>

        {/* CHOIX DU TYPE DE COMPTE */}
        <div className="grid grid-cols-2 gap-2 mb-7 rounded-xl bg-stone-100 p-1">
          <button
            type="button"
            onClick={() => {
              setAccountType("reader");
              setError("");
            }}
            className={`rounded-lg px-3 py-3 text-sm font-semibold transition ${
              accountType === "reader"
                ? "bg-white text-[#50301D] shadow-sm"
                : "text-stone-600"
            }`}
          >
            Espace lecteur
          </button>

          <button
            type="button"
            onClick={() => {
              setAccountType("admin");
              setError("");
            }}
            className={`rounded-lg px-3 py-3 text-sm font-semibold transition ${
              accountType === "admin"
                ? "bg-white text-[#50301D] shadow-sm"
                : "text-stone-600"
            }`}
          >
            Administration
          </button>
        </div>

        <form
          onSubmit={submit}
          className="space-y-5"
        >
          <label className="block text-sm font-semibold">
            Adresse e-mail

            <input
              className="input mt-2"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />
          </label>

          <label className="block text-sm font-semibold">
            Mot de passe

            <div className="relative mt-2">
              <input
                className="input w-full pr-12"
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword((prev) => !prev)
                }
                aria-label={
                  showPassword
                    ? "Masquer le mot de passe"
                    : "Afficher le mot de passe"
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-600 hover:text-[#50301D]"
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>
            </div>
          </label>

          {error && (
            <p
              role="alert"
              className="text-red-700 text-sm"
            >
              {error}
            </p>
          )}

          <button
            className="btn w-full"
            disabled={busy}
            type="submit"
          >
            {busy
              ? "Connexion…"
              : "Se connecter"}
          </button>
        </form>

        <p className="text-xs text-stone-600 mt-6">
          {accountType === "reader"
            ? "Votre compte lecteur est créé par la bibliothèque. Activez-le depuis le lien reçu par e-mail."
            : "Les comptes administrateurs sont créés uniquement par l'administrateur."}
        </p>
      </div>
    </main>
  );
}
