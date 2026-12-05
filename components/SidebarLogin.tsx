
"use client";

import {
  useEffect,
  useState,
  type FormEvent,
} from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  Eye,
  EyeOff,
  LogIn,
  Search,
  ArrowRight,
  ShieldCheck,
  BookOpen,
  UserRound,
} from "lucide-react";

// PROPRIÉTÉS DU COMPOSANT
type SidebarLoginProps = {
  onSearch?: (value: string) => void;
  searchValue?: string;
};

// PROFIL DE L'ABONNÉ
type Subscriber = {
  id: number;
  email?: string;
  first_name?: string;
  last_name?: string;
  category?: string;
  expires_at?: string;
};

// RÉPONSE DE CONNEXION
type LoginResponse = {
  token?: string;
  subscriber?: Subscriber;
  user?: Subscriber;
  message?: string;
};

// CONFIGURATION API
const API_URL = (
  process.env.NEXT_PUBLIC_SUBSCRIBER_API_URL ||
  "http://localhost:5000"
).replace(/\/+$/, "");

const LOGIN_URL =
  `${API_URL}/api/subscriber-auth/login`;

const ME_URL =
  `${API_URL}/api/subscriber-auth/me`;

// CLÉS DE STOCKAGE
const TOKEN_KEY = "subscriber_token";
const PROFILE_KEY = "subscriber_profile";

// PAGE APRÈS CONNEXION
const SUBSCRIBER_HOME = "/abonne/espace";

export default function SidebarLogin({
  onSearch,
  searchValue,
}: SidebarLoginProps) {
  const router = useRouter();

  // RECHERCHE
  const [localSearch, setLocalSearch] = useState("");

  // CONNEXION
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);

  const [checkingSession, setCheckingSession] =
    useState(true);

  const [error, setError] = useState("");

  // UTILISATEUR CONNECTÉ
  const [currentUser, setCurrentUser] =
    useState<Subscriber | null>(null);

  const effectiveSearch =
    searchValue ?? localSearch;

  // RECHERCHE DES LIVRES
  const handleSearch = (value: string) => {
    setLocalSearch(value);
    onSearch?.(value);
  };

  // VÉRIFICATION DE LA SESSION EXISTANTE
  useEffect(() => {
    let active = true;

    const checkSession = async () => {
      const token =
        sessionStorage.getItem(TOKEN_KEY);

      if (!token) {
        if (active) {
          setCurrentUser(null);
          setCheckingSession(false);
        }

        return;
      }

      try {
        const response = await fetch(ME_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(
            "Session expirée ou invalide."
          );
        }

        const data = await response.json();

        const subscriber: Subscriber | undefined =
          data.subscriber ?? data.user;

        if (!subscriber) {
          throw new Error(
            "Profil de l'abonné introuvable."
          );
        }

        if (active) {
          setCurrentUser(subscriber);

          sessionStorage.setItem(
            PROFILE_KEY,
            JSON.stringify(subscriber)
          );
        }
      } catch {
        sessionStorage.removeItem(TOKEN_KEY);
        sessionStorage.removeItem(PROFILE_KEY);

        if (active) {
          setCurrentUser(null);
        }
      } finally {
        if (active) {
          setCheckingSession(false);
        }
      }
    };

    void checkSession();

    return () => {
      active = false;
    };
  }, []);

  // CONNEXION DE L'ABONNÉ
  const handleLogin = async (
    event: FormEvent<HTMLFormElement>
  ): Promise<void> => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      // 1. ENVOYER LES IDENTIFIANTS
      const response = await fetch(LOGIN_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const data: LoginResponse =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Adresse e-mail ou mot de passe incorrect."
        );
      }

      // 2. VÉRIFIER LE TOKEN
      if (!data.token) {
        throw new Error(
          "Le serveur n'a pas retourné de token."
        );
      }

      // 3. VÉRIFIER LE PROFIL DE L'ABONNÉ
      const profileResponse = await fetch(
        ME_URL,
        {
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
          cache: "no-store",
        }
      );

      if (!profileResponse.ok) {
        throw new Error(
          "Connexion établie, mais vérification du profil impossible."
        );
      }

      const profileData =
        await profileResponse.json();

      const subscriber: Subscriber | undefined =
        profileData.subscriber ??
        profileData.user ??
        data.subscriber ??
        data.user;

      if (!subscriber) {
        throw new Error(
          "Impossible de récupérer votre profil lecteur."
        );
      }

      // 4. ENREGISTRER LE TOKEN
      sessionStorage.setItem(
        TOKEN_KEY,
        data.token
      );

      // 5. ENREGISTRER LE PROFIL
      sessionStorage.setItem(
        PROFILE_KEY,
        JSON.stringify(subscriber)
      );

      // 6. METTRE À JOUR L'INTERFACE
      setCurrentUser(subscriber);
      setPassword("");
      setShowPassword(false);
      setError("");

      // 7. REDIRECTION AUTOMATIQUE
      router.push(SUBSCRIBER_HOME);
      router.refresh();
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue pendant la connexion."
      );
    } finally {
      setLoading(false);
    }
  };

  // DÉCONNEXION
  const handleLogout = () => {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(PROFILE_KEY);

    setCurrentUser(null);
    setEmail("");
    setPassword("");
    setError("");

    router.push("/");
    router.refresh();
  };

  return (
    <aside className="space-y-6">

      {/* RECHERCHE */}
      <section className="overflow-hidden rounded-2xl bg-[#50301D] p-6 text-white shadow-lg">

        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-white/10 p-3">
            <Search size={22} />
          </div>

          <div>
            <h2 className="font-display text-2xl">
              Je cherche, je trouve...
            </h2>

            <p className="mt-1 text-xs text-white/65">
              Explorez notre catalogue
            </p>
          </div>
        </div>

        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600"
          />

          <input
            type="search"
            value={effectiveSearch}
            onChange={(e) =>
              handleSearch(e.target.value)
            }
            placeholder="Titre, auteur, catégorie..."
            aria-label="Rechercher un livre"
            className="w-full rounded-xl border-0 bg-white py-3.5 pl-11 pr-4 text-sm text-[#50301D] outline-none focus:ring-2 focus:ring-[#d9bc85]"
          />
        </div>

        <p className="mt-4 text-xs leading-5 text-white/60">
          Recherchez un livre par son titre,
          son auteur ou sa catégorie.
        </p>
      </section>

      {/* ESPACE LECTEUR */}
      <section
        id="espace-lecteur"
        className="scroll-mt-28 overflow-hidden rounded-2xl border border-[#e8e2d8] bg-white shadow-[0_10px_30px_rgba(30,50,38,.05)]"
      >

        {/* EN-TÊTE */}
        <div className="border-b border-[#eee9df] px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#f1ede3] p-3 text-[#50301D]">
              <UserRound size={22} />
            </div>

            <div>
              <h2 className="font-display text-2xl text-[#50301D]">
                Espace lecteur
              </h2>

              <p className="mt-1 text-xs text-[#594A3D]">
                Accédez à votre bibliothèque numérique
              </p>
            </div>
          </div>
        </div>

        {/* VÉRIFICATION SESSION */}
        {checkingSession ? (
          <div className="p-6 text-sm text-[#594A3D]">
            Vérification de votre session...
          </div>
        ) : currentUser ? (

          /* UTILISATEUR CONNECTÉ */
          <div className="space-y-5 p-6">

            <div className="rounded-xl bg-[#F4E9DC] p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#79471F]">
                <ShieldCheck size={18} />
                Vous êtes connecté
              </div>

              <p className="mt-2 text-sm text-[#79471F]">
                {currentUser.first_name ||
                  currentUser.email ||
                  "Lecteur"}
              </p>
            </div>

            {/* ACCÈS À L'ESPACE ABONNÉ */}
            <Link
              href={SUBSCRIBER_HOME}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#50301D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#79471F]"
            >
              Accéder à mon espace
              <ArrowRight size={16} />
            </Link>

            {/* DÉCONNEXION */}
            <button
              type="button"
              onClick={handleLogout}
              className="w-full rounded-xl border border-[#e3ddd2] px-5 py-3 text-sm font-semibold text-[#79471F] transition hover:bg-[#f7f5f0]"
            >
              Se déconnecter
            </button>
          </div>

        ) : (

          /* FORMULAIRE DE CONNEXION */
          <form
            onSubmit={handleLogin}
            className="space-y-5 p-6"
          >

            {/* EMAIL */}
            <div>
              <label
                htmlFor="sidebar-email"
                className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#594A3D]"
              >
                Adresse e-mail
              </label>

              <input
                id="sidebar-email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="exemple@email.com"
                className="w-full rounded-xl border border-[#e5e1d9] bg-[#faf9f6] px-4 py-3.5 text-sm text-[#50301D] outline-none transition focus:border-[#9f8359] focus:ring-2 focus:ring-[#9f8359]/10"
              />
            </div>

            {/* MOT DE PASSE */}
            <div>
              <label
                htmlFor="sidebar-password"
                className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#594A3D]"
              >
                Mot de passe
              </label>

              <div className="relative">
                <input
                  id="sidebar-password"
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
                  placeholder="Votre mot de passe"
                  className="w-full rounded-xl border border-[#e5e1d9] bg-[#faf9f6] px-4 py-3.5 pr-12 text-sm text-[#50301D] outline-none transition focus:border-[#9f8359] focus:ring-2 focus:ring-[#9f8359]/10"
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
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#594A3D] transition hover:text-[#50301D]"
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* MESSAGE D'ERREUR */}
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {/* BOUTON CONNEXION */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#50301D] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#79471F] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <LogIn size={18} />

              {loading
                ? "Connexion en cours..."
                : "Se connecter"}

              {!loading && (
                <ArrowRight size={17} />
              )}
            </button>

            {/* INFORMATIONS COMPTE */}
            <div className="border-t border-[#eee9df] pt-5">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={19}
                  className="mt-0.5 shrink-0 text-[#79471F]"
                />

                <p className="text-xs leading-6 text-[#594A3D]">
                  Votre compte lecteur est créé
                  exclusivement par l'administrateur
                  de la bibliothèque. Activez-le
                  depuis le lien reçu par e-mail.
                </p>
              </div>
            </div>

          </form>
        )}
      </section>

      {/* INFORMATIONS */}
      <section className="rounded-2xl border border-[#e8e2d8] bg-[#f1ede4] p-6">

        <div className="mb-3 flex items-center gap-3 text-[#50301D]">
          <BookOpen size={22} />

          <h3 className="font-display text-xl">
            Lire autrement
          </h3>
        </div>

        <p className="text-sm leading-7 text-[#594A3D]">
          Découvrez nos ebooks et profitez
          d'une expérience de lecture adaptée
          à votre catégorie d'accès.
        </p>

        <Link
          href="/infos-pratiques"
          className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#50301D] hover:underline"
        >
          En savoir plus
          <ArrowRight size={16} />
        </Link>
      </section>

    </aside>
  );
}
