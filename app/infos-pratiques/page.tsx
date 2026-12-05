
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BookOpenText,
  Check,
  Clock3,
  Download,
  FileText,
  LibraryBig,
  LockKeyhole,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
  UserRoundPlus,
  Users,
  X,
} from "lucide-react";

const informations = [
  {
    number: "01",
    icon: LibraryBig,
    title: "Accès à la bibliothèque",
    description:
      "Notre catalogue est accessible librement. Découvrez les ouvrages, consultez leurs descriptions et explorez les différentes catégories littéraires.",
    details:
      "Pour accéder à la lecture des ebooks, un compte lecteur est nécessaire.",
  },
  {
    number: "02",
    icon: BookOpenText,
    title: "Lecture numérique",
    description:
      "Profitez de notre collection de livres numériques depuis votre ordinateur, votre tablette ou votre téléphone.",
    details:
      "Les fonctionnalités disponibles dépendent des autorisations de votre compte.",
  },
  {
    number: "03",
    icon: UserRoundPlus,
    title: "Création de compte",
    description:
      "Les comptes lecteurs sont créés exclusivement par l'administrateur de la bibliothèque.",
    details:
      "Contactez l'équipe de la bibliothèque pour demander votre accès personnel.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Accès sécurisé",
    description:
      "Chaque lecteur dispose d'un espace personnel protégé par ses identifiants de connexion.",
    details:
      "Les droits de lecture et de téléchargement sont définis par l'administrateur.",
  },
];

const accessFeatures = [
  {
    label: "Consulter le catalogue",
    read: true,
    download: true,
  },
  {
    label: "Voir les détails des livres",
    read: true,
    download: true,
  },
  {
    label: "Lire les ebooks en ligne",
    read: true,
    download: true,
  },
  {
    label: "Télécharger les ebooks autorisés",
    read: false,
    download: true,
  },
];

export default function Infos() {
  return (
    <main className="min-h-screen bg-[#faf8f4] text-[#50301D]">

      

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 pb-8 pt-20 md:pt-24">
        <div className="mb-12 max-w-3xl">
          <div className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[.22em] text-[#79471F]">
            <span className="h-px w-8 bg-[#b58c56]" />
            Tout savoir
          </div>

          <h2 className="font-display text-4xl tracking-tight md:text-5xl">
            Une bibliothèque pensée
            <br />
            <em className="text-[#79471F]">
              pour ses lecteurs.
            </em>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-[#594A3D]">
            Biblio Librairie vous accompagne dans la
            découverte des livres et l'accès aux
            ressources numériques. Voici les principales
            informations à connaître.
          </p>
        </div>

        {/* CARTES */}
        <div
          id="informations"
          className="grid gap-6 md:grid-cols-2"
        >
          {informations.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="group relative overflow-hidden rounded-2xl border border-[#eae5da] bg-white p-8 shadow-[0_5px_25px_rgba(80,48,29,.035)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(80,48,29,.09)] md:p-10"
              >
                <div className="mb-8 flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f1eee5] text-[#79471F] transition group-hover:bg-[#50301D] group-hover:text-white">
                    <Icon size={27} strokeWidth={1.7} />
                  </div>

                  <span className="font-display text-4xl text-[#e9e5dd]">
                    {item.number}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-semibold text-[#50301D]">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#594A3D]">
                  {item.description}
                </p>

                <div className="mt-7 border-t border-[#eeeae2] pt-5">
                  <p className="flex items-start gap-3 text-sm leading-6 text-[#79471F]">
                    <Check
                      size={17}
                      className="mt-1 shrink-0 text-[#79471F]"
                    />
                    {item.details}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CATÉGORIES D'ACCÈS */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="mb-12 text-center">
          <span className="text-xs font-bold uppercase tracking-[.22em] text-[#79471F]">
            Nos formules de lecture
          </span>

          <h2 className="mt-4 font-display text-4xl md:text-5xl">
            Deux catégories,
            <br />
            <em className="text-[#79471F]">
              une même passion.
            </em>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#594A3D]">
            Selon les droits attribués à votre compte,
            profitez de la lecture en ligne ou du
            téléchargement des ouvrages numériques
            autorisés.
          </p>
        </div>

        {/* CARTES DES CATÉGORIES */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* CATÉGORIE 1 */}
          <div className="rounded-2xl border border-[#e7e1d6] bg-white p-8 md:p-10">
            <div className="mb-8 flex items-center justify-between">
              <div className="rounded-2xl bg-[#f1eee5] p-4 text-[#79471F]">
                <BookOpen size={30} />
              </div>

              <span className="rounded-full bg-[#f3f0e9] px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[#79471F]">
                Catégorie 01
              </span>
            </div>

            <h3 className="font-display text-3xl text-[#50301D]">
              Lecture en ligne
            </h3>

            <p className="mt-4 min-h-[80px] text-sm leading-7 text-[#594A3D]">
              Consultez les ebooks directement depuis
              votre navigateur, sans possibilité de
              téléchargement via la plateforme.
            </p>

            <div className="my-8 h-px bg-[#eeeae2]" />

            <ul className="space-y-5">
              {accessFeatures.map((feature) => (
                <li
                  key={feature.label}
                  className="flex items-center justify-between gap-4"
                >
                  <span className="text-sm text-[#594A3D]">
                    {feature.label}
                  </span>

                  {feature.read ? (
                    <Check
                      size={19}
                      className="shrink-0 text-[#79471F]"
                    />
                  ) : (
                    <X
                      size={19}
                      className="shrink-0 text-[#c5aaa1]"
                    />
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex items-center gap-3 rounded-xl bg-[#f6f4ee] p-4 text-sm text-[#594A3D]">
              <LockKeyhole
                size={20}
                className="shrink-0 text-[#79471F]"
              />
              Téléchargement non autorisé
            </div>
          </div>

          {/* CATÉGORIE 2 */}
          <div className="relative overflow-hidden rounded-2xl bg-[#50301D] p-8 text-white shadow-[0_20px_50px_rgba(80,48,29,.15)] md:p-10">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

            <div className="relative z-10">
              <div className="mb-8 flex items-center justify-between">
                <div className="rounded-2xl bg-white/10 p-4 text-[#e6c48f]">
                  <Download size={30} />
                </div>

                <span className="rounded-full bg-[#e6c48f] px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[#50301D]">
                  Catégorie 02
                </span>
              </div>

              <h3 className="font-display text-3xl">
                Lecture & téléchargement
              </h3>

              <p className="mt-4 min-h-[80px] text-sm leading-7 text-white/70">
                Profitez de la lecture numérique en ligne
                et téléchargez les ebooks pour lesquels
                vous disposez d'une autorisation.
              </p>

              <div className="my-8 h-px bg-white/15" />

              <ul className="space-y-5">
                {accessFeatures.map((feature) => (
                  <li
                    key={feature.label}
                    className="flex items-center justify-between gap-4"
                  >
                    <span className="text-sm text-white/80">
                      {feature.label}
                    </span>

                    {feature.download ? (
                      <Check
                        size={19}
                        className="shrink-0 text-[#e6c48f]"
                      />
                    ) : (
                      <X
                        size={19}
                        className="shrink-0 text-white/40"
                      />
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex items-center gap-3 rounded-xl border border-white/10 bg-white/10 p-4 text-sm text-[#e6d6b8]">
                <ShieldCheck
                  size={20}
                  className="shrink-0"
                />
                Accès selon les autorisations accordées
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMMENT OBTENIR UN COMPTE */}
      <section className="bg-[#efede5]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-[.22em] text-[#79471F]">
                Espace lecteur
              </span>

              <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
                Comment obtenir
                <br />
                <em className="text-[#79471F]">
                  votre accès ?
                </em>
              </h2>

              <p className="mt-6 max-w-lg leading-8 text-[#594A3D]">
                Pour garantir un accès organisé et
                sécurisé à nos ressources, les comptes
                sont créés par l'équipe administrative
                de la bibliothèque.
              </p>

              <Link
                href="/#catalogue"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#50301D] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#79471F]"
              >
                Découvrir le catalogue
                <ArrowUpRight size={18} />
              </Link>
            </div>

            <div className="space-y-4">
              {[
                {
                  step: "01",
                  title: "Contactez la bibliothèque",
                  text: "Adressez-vous à l'équipe responsable pour demander l'ouverture d'un compte.",
                },
                {
                  step: "02",
                  title: "Création de votre compte",
                  text: "L'administrateur enregistre vos informations et définit votre catégorie d'accès.",
                },
                {
                  step: "03",
                  title: "Connectez-vous",
                  text: "Utilisez vos identifiants sur la page d'accueil pour accéder aux ebooks autorisés.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="flex items-start gap-5 rounded-2xl border border-[#e5dfd3] bg-white p-6 shadow-sm"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#50301D] font-display text-lg text-[#e6c48f]">
                    {item.step}
                  </span>

                  <div>
                    <h3 className="font-semibold text-[#50301D]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-[#594A3D]">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HORAIRES ET CONTACT */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-[.22em] text-[#79471F]">
            Nous retrouver
          </span>

          <h2 className="mt-4 font-display text-4xl md:text-5xl">
            Horaires & coordonnées
          </h2>

          <p className="mt-4 text-[#594A3D]">
            Les informations officielles seront
            communiquées par l'administration.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Clock3,
              title: "Horaires d'ouverture",
              description:
                "Les horaires de la bibliothèque seront prochainement disponibles.",
            },
            {
              icon: MapPin,
              title: "Notre adresse",
              description:
                "L'adresse officielle de la bibliothèque sera renseignée ici.",
            },
            {
              icon: Mail,
              title: "Nous contacter",
              description:
                "Les coordonnées de contact seront communiquées par la bibliothèque.",
            },
          ].map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-[#e9e4da] bg-white p-7"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#f2eee5] text-[#79471F]">
                <Icon size={23} />
              </div>

              <h3 className="font-display text-xl text-[#50301D]">
                {title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#594A3D]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
