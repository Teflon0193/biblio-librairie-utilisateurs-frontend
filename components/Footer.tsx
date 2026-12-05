
import Link from "next/link";
import { LibraryBig, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#50301D] text-white">
      <div className="shell py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr] md:gap-14">

          {/* LOGO ET PRÉSENTATION */}
          <div className="flex flex-col items-start">

            
<Link
  href="/"
  aria-label="Accueil Biblio-Librairie Grand Tambour"
  className="relative flex h-[100px] w-[240px] items-center justify-start sm:w-[270px]"
>
  <img
    src="/logob.png"
    alt="Biblio-Librairie Grand Tambour"
    className="block h-full w-full origin-left scale-[1.5] object-contain object-left sm:scale-[1.7]"
  />
</Link>


            <p className="mt-4 max-w-[310px] text-sm leading-7 text-white/70">
              Un espace de découverte, de savoir et de lecture.
              Retrouvez notre catalogue et accédez aux ressources
              numériques selon vos droits de lecteur.
            </p>

            <div className="mt-5 flex items-center gap-2 text-xs font-medium text-[#e6c48f]">
              <LibraryBig size={16} />
              <span>Bibliothèque & lecture numérique</span>
            </div>
          </div>

          {/* NAVIGATION */}
          <div>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.18em] text-[#e6c48f]">
              Navigation
            </h3>

            <ul className="space-y-4 text-sm text-white/75">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  href="/#catalogue"
                  className="transition hover:text-white"
                >
                  Catalogue
                </Link>
              </li>
              <li>
                <Link
                  href="/infos-pratiques"
                  className="transition hover:text-white"
                >
                  Infos pratiques
                </Link>
              </li>
              <li>
                <Link
                  href="/#espace-lecteur"
                  className="transition hover:text-white"
                >
                  Espace lecteur
                </Link>
              </li>
            </ul>
          </div>

          {/* INFORMATIONS */}
          <div>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.18em] text-[#e6c48f]">
              Informations
            </h3>

            <div className="space-y-5 text-sm leading-6 text-white/75">
              <p className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-1 shrink-0 text-[#e6c48f]"
                />
                <span>
                  Consultez la page Infos pratiques pour
                  les modalités d'accès.
                </span>
              </p>

              <p className="flex items-start gap-3">
                <Mail
                  size={18}
                  className="mt-1 shrink-0 text-[#e6c48f]"
                />
                <span>
                  Pour nous contacter, rendez-vous dans
                  les informations pratiques.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-white/10">
        <div className="shell flex flex-col justify-between gap-3 py-5 text-xs text-white/50 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} Biblio-Librairie
            Grand Tambour. Tous droits réservés.
          </span>

          <span>
            Le savoir se partage, la lecture nous rassemble.
          </span>
        </div>
      </div>
    </footer>
  );
}
