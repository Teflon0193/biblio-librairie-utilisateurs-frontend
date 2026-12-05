
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";

// URL du backend des abonnements.
// Ne pas utiliser NEXT_PUBLIC_API_URL ici,
// car elle peut déjà contenir /api/biblio.
const API_URL = (
  process.env.NEXT_PUBLIC_SUBSCRIBER_API_URL ||
  "http://localhost:5000"
).replace(/\/+$/, "");

const ACTIVATION_URL =
  `${API_URL}/api/subscriber-auth/activate`;

type ApiResponse = {
  success?: boolean;
  message?: string;
};

export default function ActivationPage() {
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] =
    useState<string>("");

  const [showPassword, setShowPassword] =
    useState<boolean>(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<boolean>(false);

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();
    setError("");

    const token = new URLSearchParams(
      window.location.search
    ).get("token");

    if (!token) {
      setError(
        "Lien d'activation invalide ou manquant."
      );
      return;
    }

    if (password.length < 12) {
      setError(
        "Le mot de passe doit contenir au moins 12 caractères."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError(
        "Les mots de passe ne correspondent pas."
      );
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(ACTIVATION_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token,
          password,
        }),
      });

      const data: ApiResponse =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Impossible d'activer votre compte."
        );
      }

      setSuccess(true);
      setPassword("");
      setConfirmPassword("");
      setShowPassword(false);
      setShowConfirmPassword(false);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError(
          "Une erreur est survenue lors de l'activation."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F5F1] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        {/* HEADER */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">
            📚
          </div>

          <h1 className="text-2xl font-bold text-[#50301D]">
            Biblio Librairie
          </h1>

          <p className="text-gray-500 mt-2">
            Activation de votre compte lecteur
          </p>
        </div>

        {success ? (
          /* ACTIVATION RÉUSSIE */
          <div className="text-center">
            <div className="text-5xl mb-4">
              ✅
            </div>

            <h2 className="text-xl font-semibold text-green-700">
              Compte activé !
            </h2>

            <p className="text-gray-600 mt-3 mb-6">
              Votre mot de passe a été enregistré
              avec succès. Vous pouvez maintenant
              vous connecter à votre espace lecteur.
            </p>

            <Link
  href="/#espace-lecteur"
  className="block w-full text-center bg-[#50301D] text-white py-3 rounded-lg font-semibold hover:bg-[#79471F] transition-colors"
>
  Se connecter à mon espace lecteur
</Link>
          </div>
        ) : (
          /* FORMULAIRE D'ACTIVATION */
          <form onSubmit={handleSubmit}>
            <p className="text-gray-600 mb-6 text-sm">
              Bienvenue sur Biblio Librairie.
              Pour accéder à votre bibliothèque
              numérique, veuillez définir votre
              mot de passe personnel.
            </p>

            {/* NOUVEAU MOT DE PASSE */}
            <div className="mb-5">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Nouveau mot de passe
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  placeholder="12 caractères minimum"
                  minLength={12}
                  maxLength={256}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-12 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#50301D]"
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
                  aria-pressed={showPassword}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#50301D] transition-colors"
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* CONFIRMATION DU MOT DE PASSE */}
            <div className="mb-5">
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Confirmer le mot de passe
              </label>

              <div className="relative">
                <input
                  id="confirmPassword"
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                  placeholder="Confirmez votre mot de passe"
                  minLength={12}
                  maxLength={256}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-12 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#50301D]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(
                      (prev) => !prev
                    )
                  }
                  aria-label={
                    showConfirmPassword
                      ? "Masquer la confirmation"
                      : "Afficher la confirmation"
                  }
                  aria-pressed={showConfirmPassword}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#50301D] transition-colors"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* MESSAGE D'ERREUR */}
            {error && (
              <div
                role="alert"
                className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg mb-5 text-sm"
              >
                {error}
              </div>
            )}

            {/* BOUTON D'ACTIVATION */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#50301D] text-white py-3 rounded-lg font-semibold hover:bg-[#79471F] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading
                ? "Activation en cours..."
                : "Activer mon compte"}
            </button>

            <p className="text-center text-gray-500 text-xs mt-5">
              Votre mot de passe restera confidentiel.
              Ne le communiquez à personne.
            </p>
          </form>
        )}
      </div>
    </main>
  );
}
