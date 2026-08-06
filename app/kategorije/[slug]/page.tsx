import { notFound } from "next/navigation";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { categories } from "@/app/data/categories";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    return {
      title: "Kategorija nije pronadjena | ocijeni.ba",
    };
  }

  return {
    title: `${category.name} | ocijeni.ba`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="relative h-[60vh] w-full overflow-hidden">
        <Image
          src={category.image}
          alt={category.name}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <Link
          href="/"
          className="absolute top-6 left-6 z-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/10"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Nazad na pocetnu
        </Link>
      </div>

      <section className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
        <span className="text-sm font-medium tracking-widest text-emerald-400 uppercase">
          {category.count.toLocaleString("bs")} tvrtki
        </span>
        <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-5xl font-semibold tracking-tight text-white sm:text-6xl">
          {category.name}
        </h1>
        <p className="mt-4 text-xl text-foreground/70">{category.description}</p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {category.highlights.map((highlight) => (
            <div
              key={highlight}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center"
            >
              <span className="font-medium text-foreground/90">{highlight}</span>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/5 bg-white/[0.02] p-8 sm:flex-row sm:items-center">
          <div>
            <span className="text-sm text-foreground/50">Prosjecna ocjena</span>
            <p className="font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold text-white">
              <span className="text-gold">★</span> 4.7
            </p>
          </div>
          <Link
            href="/#kontakt"
            className="inline-flex h-14 items-center justify-center rounded-full bg-gradient-to-r from-emerald-400 via-green-500 to-teal-500 px-8 text-base font-semibold text-white shadow-lg shadow-green-500/25 transition-transform hover:scale-105"
          >
            Dodaj svoju tvrtku
          </Link>
        </div>
      </section>
    </main>
  );
}
