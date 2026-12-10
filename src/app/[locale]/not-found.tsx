import Link from "next/link";
import Icon from "@/components/icon";
import { getDictionary } from "@/i18n/dictionaries";

// not-found params olmaydi, shuning uchun ikki tilda ko'rsatamiz (statik qoladi)
export default function NotFound() {
  const uz = getDictionary("uz").notFound;
  const ru = getDictionary("ru").notFound;

  return (
    <main className="relative grid min-h-svh place-items-center overflow-hidden px-6 text-center">
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <div className="relative">
        <p className="text-gradient-brand text-8xl font-bold tracking-tighter">404</p>
        <h1 className="mt-4 text-3xl font-semibold text-fg">{uz.title}</h1>
        <p className="mt-2 text-mute">{uz.text}</p>
        <p lang="ru" className="mt-6 text-lg font-medium text-body">{ru.title}</p>
        <p lang="ru" className="mt-1 text-sm text-mute">{ru.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/uz" className="btn-primary h-12 px-6">
            {uz.back}
            <Icon name="arrow" className="size-4" />
          </Link>
          <Link href="/ru" lang="ru" className="btn-ghost h-12 px-6">
            {ru.back}
          </Link>
        </div>
      </div>
    </main>
  );
}
