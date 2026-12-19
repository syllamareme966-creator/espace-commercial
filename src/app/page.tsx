import Link from "next/link";

// Page d'accueil publique.
export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex justify-end p-4 text-sm">
        <Link href="/connexion" className="link">Se connecter</Link>
      </header>
      <main className="flex flex-1 items-center justify-center px-6 pb-16">
        <div className="max-w-xl text-center">
          <h1 className="text-[clamp(1.9rem,6vw,2.8rem)] font-bold leading-tight">Gérez votre activité simplement.</h1>
          <p className="mt-4 text-lg text-slate-600">
            Créez vos devis, factures et suivez vos ventes depuis un seul espace.
          </p>
          <Link
            href="/inscription"
            className="mt-8 block rounded-xl bg-emerald-700 px-7 py-4 text-lg font-semibold text-white hover:bg-emerald-800 sm:inline-block"
          >
            Créer mon compte gratuitement
          </Link>
          <p className="mt-5 text-sm text-slate-500">Créer une facture, c’est facile.</p>
        </div>
      </main>
    </div>
  );
}